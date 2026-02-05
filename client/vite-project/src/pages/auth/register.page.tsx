import { memo } from 'react';
import { RegisterForm } from '../../features/auth/components/RegisterForm';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
    return (

        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--color-slate-50),_var(--color-slate-100))] flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                {}
                <div className="mx-auto h-12 w-12 bg-blue-600 rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center mb-6">
                    <div className="h-6 w-6 border-3 border-white rounded-full border-t-transparent animate-[spin_3s_linear_infinite]" />
                </div>

                <h1 className="text-4xl font-black text-slate-900 tracking-tight sm:text-5xl">
                    Get started.
                </h1>
                <p className="mt-3 text-lg text-slate-500 font-medium">
                    Create your account to manage reimbursements.
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-lg">
                {}
                <div className="bg-white/80 backdrop-blur-sm px-8 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-200/60 rounded-3xl">
                    <RegisterForm />

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-sm font-medium text-slate-500">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold transition-all hover:underline underline-offset-4"
                            >
                                Sign in
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </p>
                    </div>
                </div>

                {}
                <div className="mt-8 flex justify-center space-x-6 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                    <span>Privacy</span>
                    <span>&bull;</span>
                    <span>Terms</span>
                    <span>&bull;</span>
                    <span>Help</span>
                </div>
            </div>
        </div>
    );
};

export default memo(RegisterPage);