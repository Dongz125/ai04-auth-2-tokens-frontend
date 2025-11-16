import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import userService from '../services/userService'
import '../styles/register.css'

export default function Register() {
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const registerMutation = useMutation({
        mutationFn: (data) => userService.register(data),
        onSuccess: (res) => {
            if (res.status === 'success') {
                toast.success(res.message || 'Đăng ký thành công!')
                setTimeout(() => navigate('/login'), 2000)
            } else {
                toast.error(res.message || 'Đăng ký thất bại!')
            }
        },
        onError: (error) => {
            const message = error.response?.data?.message || 'Đăng ký thất bại!'
            toast.error(message)
        },
    })

    const onSubmit = (data) => {
        registerMutation.mutate(data)
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <h3 className="text-center mb-4">Đăng ký</h3>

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
                                minLength: {
                                    value: 6,
                                    message: 'Mật khẩu cần ít nhất 6 ký tự',
                                },
                            })}
                        />
                        {errors.password && (
                            <div className="invalid-feedback">
                                {errors.password.message}
                            </div>
                        )}
                    </div>

                    {registerMutation.isError && (
                        <div className="alert alert-danger p-2">
                            {registerMutation.error.response?.data?.message ||
                                'Lỗi không xác định'}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-success w-100"
                        disabled={registerMutation.isLoading}
                    >
                        {registerMutation.isLoading
                            ? 'Đang đăng ký...'
                            : 'Đăng ký'}
                    </button>
                    <div className="text-center mt-3">
                        <Link to="/login">Đã có tài khoản? Đăng nhập</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
