import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useAuth } from './useAuth'
import axiosClient from '../services/axiosConfig'

const API_URL = 'https://ai04-auth-2-tokens-backend.onrender.com'

const AuthInterceptor = () => {
    const { logout, setAccessToken } = useAuth()
    const queryClient = useQueryClient()

    useEffect(() => {
        const responseInterceptor = axiosClient.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config

                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true

                    const refreshToken = localStorage.getItem('refreshToken')
                    if (!refreshToken) {
                        logout()
                        return Promise.reject(error)
                    }

                    try {
                        const { data } = await axios.post(
                            `${API_URL}/user/refresh`,
                            { token: refreshToken },
                        )

                        const newAccessToken = data.data.accessToken

                        setAccessToken(newAccessToken)

                        axiosClient.defaults.headers.common[
                            'Authorization'
                        ] = `Bearer ${newAccessToken}`

                        originalRequest.headers[
                            'Authorization'
                        ] = `Bearer ${newAccessToken}`

                        return axiosClient(originalRequest)
                    } catch (refreshError) {
                        // Refresh thất bại (token hết hạn), logout
                        logout()
                        queryClient.clear() // Xóa cache React Query
                        return Promise.reject(refreshError)
                    }
                }

                return Promise.reject(error)
            },
        )

        // Cleanup
        return () => {
            axiosClient.interceptors.response.eject(responseInterceptor)
        }
    }, [logout, queryClient, setAccessToken])

    return null // Component này không render gì cả
}

export default AuthInterceptor
