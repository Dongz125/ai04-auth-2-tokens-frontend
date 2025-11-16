import axiosClient from './axiosConfig'

const userService = {
    register: async (data) => {
        return axiosClient.post('/user/register', data)
    },

    login: async (data) => {
        return axiosClient.post('/user/login', data)
    },

    getProfile: async () => {
        return axiosClient.get('/user/profile')
    },

    refreshToken: async (token) => {
        return axiosClient.post('/user/refresh', { token })
    },
}

export default userService
