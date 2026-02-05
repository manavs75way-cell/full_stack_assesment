import { memo } from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = memo(() => {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-950 px-6 overflow-hidden">

            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />

            <div className="relative z-10 text-center">

                <h1 className="text-[12rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-700 select-none opacity-20">
                    404
                </h1>

                <div className="-mt-16">
                    <h2 className="text-3xl font-semibold text-white mb-3">
                        Lost in space?
                    </h2>
                    <p className="text-slate-400 max-w-md mx-auto mb-8">
                        The page you're looking for has drifted out of orbit.
                        Let's get you back to mission control.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/"
                            className="w-full sm:w-auto px-8 py-3 bg-white text-slate-950 font-medium rounded-full hover:bg-blue-50 transition-all duration-200 shadow-lg shadow-white/5"
                        >
                            Return Home
                        </Link>

                        <button
                            onClick={() => window.history.back()}
                            className="w-full sm:w-auto px-8 py-3 border border-slate-700 text-slate-300 font-medium rounded-full hover:bg-slate-900 transition-all duration-200"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        </div>
    );
});

NotFoundPage.displayName = 'NotFoundPage';