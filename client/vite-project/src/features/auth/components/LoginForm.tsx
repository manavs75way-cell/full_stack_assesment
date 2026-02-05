import  { memo, useEffect } from 'react';
import { useAuthForm } from '../hooks/useAuthForm';
import { useLoginMutation } from '../authApi';
import { loginSchema } from '../auth.schema';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../../types/auth';

export const LoginForm = memo(() => {
    const navigate = useNavigate();
    const [login, loginResult] = useLoginMutation();

    const { form, onSubmit, isLoading, error } = useAuthForm({
        schema: loginSchema,
        mutation: [login, loginResult],
        defaultValues: { email: '', password: '' },
        onSuccess: (data: any) => {

            const role = data.user.role;
            if (role === UserRole.EMPLOYEE) navigate('/employee/dashboard');
            else if (role === UserRole.MANAGER) navigate('/manager/dashboard');
            else if (role === UserRole.FINANCE) navigate('/finance/dashboard');
            else navigate('/');
        }
    });

    const { register, formState: { errors, isValid }, setFocus } = form;
    const errorMessage = (error as any)?.data?.message || 'Login failed. Please check your credentials.';

    useEffect(() => {
        setFocus('email');
    }, [setFocus]);

    return (
        <div className="w-full max-w-md mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h2>
                <p className="text-gray-500 mt-2">Sign in to handle expenses and approvals</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-in fade-in slide-in-from-top-2">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{errorMessage}</p>
                        </div>
                    </div>
                </div>
            )}

            <form onSubmit={onSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                        {...register('email')}
                        type="email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        placeholder="you@company.com"
                    />
                    {errors.email && <p className="text-sm text-red-500 font-medium">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input
                        {...register('password')}
                        type="password"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        placeholder="••••••••"
                    />
                    {errors.password && <p className="text-sm text-red-500 font-medium">{errors.password.message}</p>}
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                        <span className="ml-2 text-sm text-gray-500">Remember me</span>
                    </label>
                    <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
                </div>

                <button
                    type="submit"
                    disabled={isLoading || !isValid}
                    className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all transform active:scale-[0.98]"
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Signing in...
                        </span>
                    ) : 'Sign In'}
                </button>
            </form>
        </div>
    );
});

LoginForm.displayName = 'LoginForm';
