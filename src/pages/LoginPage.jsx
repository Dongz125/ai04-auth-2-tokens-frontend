import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import userService from '../services/userService'
import { useAuth } from '../auth/useAuth'

export default function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const loginMutation = useMutation({
        mutationFn: (data) => userService.login(data),
        onSuccess: (res) => {
            if (res.status === 'success') {
                toast.success(res.message || 'Đăng nhập thành công!')
                login(res.data)
                setTimeout(() => navigate('/home'), 1500)
            } else {
                toast.error(res.message || 'Đăng nhập thất bại!')
            }
        },
        onError: (error) => {
            const message =
                error.response?.data?.message || 'Đăng nhập thất bại!'
            toast.error(message)
        },
    })

    const onSubmit = (data) => {
        loginMutation.mutate(data)
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <h3 className="text-center mb-4">Đăng nhập</h3>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className={`form-control ${
                                errors.email ? 'is-invalid' : ''
                            }`}
                            {...register('email', {
                                required: 'Email là bắt buộc',
                            })}
                        />
                        {errors.email && (
                            <div className="invalid-feedback">
                                {errors.email.message}
                            </div>
                        )}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Mật khẩu</label>
                        <input
                            type="password"
                            className={`form-control ${
                                errors.password ? 'is-invalid' : ''
                            }`}
                            {...register('password', {
                                required: 'Mật khẩu là bắt buộc',
                            })}
                        />
                        {errors.password && (
                            <div className="invalid-feedback">
                                {errors.password.message}
                            </div>
                        )}
                    </div>

                    {loginMutation.isError && (
                        <div className="alert alert-danger p-2">
                            {loginMutation.error.response?.data?.message ||
                                'Lỗi không xác định'}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loginMutation.isLoading}
                    >
                        {loginMutation.isLoading
                            ? 'Đang đăng nhập...'
                            : 'Đăng nhập'}
                    </button>
                    <div className="text-center mt-3">
                        <Link to="/register">Chưa có tài khoản? Đăng ký</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
