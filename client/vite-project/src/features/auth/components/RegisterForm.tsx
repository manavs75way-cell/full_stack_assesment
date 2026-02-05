import { memo, useEffect } from 'react';
import { useAuthForm } from '../hooks/useAuthForm';
import { useRegisterMutation } from '../authApi';
import { registerSchema } from '../auth.schema';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../../types/auth';

export const RegisterForm = memo(() => {
    const navigate = useNavigate();
    const [registerMutation, registerResult] = useRegisterMutation();

    const { form, onSubmit, isLoading, error } = useAuthForm({
        schema: registerSchema,
        mutation: [registerMutation, registerResult],
        defaultValues: { role: UserRole.EMPLOYEE },
        onSuccess: () => navigate('/login')
    });

    const { register, watch, setValue, formState: { errors, isValid }, setFocus } = form;
    const selectedRole = watch('role');

    useEffect(() => {
        if (selectedRole !== UserRole.EMPLOYEE) {
            setValue('managerId', undefined);
        }
    }, [selectedRole, setValue]);
    const errorMessage = (error as any)?.data?.message || 'Registration failed. Please try again.';

    useEffect(() => {
        setFocus('name');
    }, [setFocus]);

    return (
        <div className="w-full max-w-lg mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h2>
                <p className="text-gray-500 mt-2">Join the team and start managing expenses</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-in fade-in slide-in-from-top-2">
                    <p className="text-sm text-red-700 font-medium">{errorMessage}</p>
                </div>
            )}

            <form onSubmit={onSubmit} className="space-y-5">
                <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        {...register('name')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        placeholder="John Doe"
                    />
                    {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                        {...register('email')}
                        type="email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        placeholder="john@company.com"
                    />
                    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            {...register('password')}
                            type="password"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm</label>
                        <input
                            {...register('confirmPassword')}
                            type="password"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            placeholder="••••••••"
                        />
                        {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword.message}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <div className="relative">
                        <select
                            {...register('role')}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none cursor-pointer"
                        >
                            {Object.values(UserRole).map((role) => (
                                <option key={role} value={role}>{role.charAt(0) + role.slice(1).toLowerCase()}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${selectedRole === UserRole.EMPLOYEE ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Manager ID</label>
                    <input
                        {...register('managerId')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        placeholder="Enter valid 24-char Manager ID"
                    />
                    {errors.managerId && <p className="text-sm text-red-500 mt-1">{errors.managerId.message}</p>}
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={isLoading || !isValid}
                        className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all transform active:scale-[0.98]"
                    >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </div>
            </form>
        </div>
    );
});

RegisterForm.displayName = 'RegisterForm';
