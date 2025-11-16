import axios from 'axios'

const axiosClient = axios.create({
    baseURL: 'https://ai04-auth-2-tokens-backend.onrender.com',
    headers: {
        'Content-Type': 'application/json',
    },
})

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        return Promise.reject(error)
    },
)

export default axiosClient
