import { useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth/useAuth'
import userService from '../services/userService'
import '../styles/home.css'

export default function Home() {
    const navigate = useNavigate()
    const { logout } = useAuth()
    const queryClient = useQueryClient()

    const {
        data: profile,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['userProfile'],
        queryFn: () => userService.getProfile(),
    })

    const handleLogout = () => {
        queryClient.clear()

        logout()

        navigate('/login')
    }

    if (isLoading) {
        return <div className="home-container">Đang tải dữ liệu...</div>
    }

    if (isError) {
        return <div className="home-container">Lỗi khi tải dữ liệu!</div>
    }

    return (
        <div className="home-container">
            <div className="home-card">
                <div className="d-flex justify-content-between align-items-center">
                    <h2 className="welcome">
                        Chào, {profile?.data?.email || 'User'}!
                    </h2>
                    <button className="btn logout-btn" onClick={handleLogout}>
                        Đăng xuất
                    </button>
                </div>
                <hr />
                <p>Đây là trang chính — chỉ truy cập được khi đã đăng nhập.</p>
                <pre>{JSON.stringify(profile?.data, null, 2)}</pre>
            </div>
        </div>
    )
}
