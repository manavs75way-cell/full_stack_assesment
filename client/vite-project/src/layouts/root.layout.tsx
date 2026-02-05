import { memo } from "react";
import { Outlet, Link } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import { ShieldCheck } from 'lucide-react';

const RootLayout = () => {
    return (
        <div className="relative min-h-screen flex flex-col bg-slate-50 selection:bg-indigo-100 selection:text-indigo-700">

            <Toaster
                position="top-right"
                toastOptions={{
                    className: 'border border-slate-200 shadow-xl text-slate-800 font-medium',
                    duration: 4000,
                }}
            />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-50/50 blur-[120px] rounded-full" />
                <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-blue-50/50 blur-[120px] rounded-full" />
            </div>

            <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
                <div className="container mx-auto h-16 px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-200">
                            <ShieldCheck className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-slate-900">
                            ESY<span className="text-indigo-600">System</span>
                        </span>
                    </Link>

                    <nav className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                System Online
                            </span>
                        </div>
                    </nav>
                </div>
            </header>

            <main className="relative flex-grow container mx-auto px-6 py-12">
                <div className="mx-auto max-w-5xl">
                    <Outlet />
                </div>
            </main>

            <footer className="border-t border-slate-200 bg-white py-8">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} Enterprise Systems Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm font-medium text-slate-400">
                        <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default memo(RootLayout);