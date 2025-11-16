import { createContext, useState } from 'react'
import axiosClient from '../services/axiosConfig'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null)

    const login = (authData) => {
        setAccessToken(authData.accessToken)

        localStorage.setItem('refreshToken', authData.refreshToken)

        axiosClient.defaults.headers.common[
            'Authorization'
        ] = `Bearer ${authData.accessToken}`
    }

    const logout = () => {
        setAccessToken(null)
        localStorage.removeItem('refreshToken')
        delete axiosClient.defaults.headers.common['Authorization']
    }

    return (
        <AuthContext.Provider
            value={{ accessToken, login, logout, setAccessToken }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
