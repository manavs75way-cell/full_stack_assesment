import { memo, useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LogoutButton } from '../features/auth/components/LogoutButton';
import toast from 'react-hot-toast';
import {
    LayoutDashboard,
    CheckCircle,
    UserCircle,
    ShieldCheck
} from 'lucide-react';

const ManagerLayout = () => {
    const location = useLocation();
    const [user, setUser] = useState<{ id: string; name: string; email: string; role?: string } | null>(null);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                setUser(JSON.parse(userStr));
            } catch (e) {
                console.error('Failed to parse user from localStorage', e);
            }
        }
    }, []);

    const copyManagerId = () => {
        if (user?.id) {
            navigator.clipboard.writeText(user.id);
            toast.success('Manager ID copied to clipboard!');
        }
    };

    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('dashboard')) return 'Dashboard Overview';
        if (path.includes('approvals')) return 'Approval Management';
        if (path.includes('profile')) return 'Account Settings';
        return 'Manager Portal';
    };

    const navItems = [
        { to: '/manager/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/manager/approvals', label: 'Pending Approvals', icon: CheckCircle },
        { to: '/manager/profile', label: 'Profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50/50">
            {}
            <aside className="hidden w-72 flex-col border-r border-slate-800 bg-slate-900 md:flex">
                {}
                <div className="container mx-auto h-16 px-6 flex justify-between items-center border-b border-slate-800">
                    <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-900/50">
                            <ShieldCheck className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-white">
                            ESY<span className="text-indigo-400">System</span>
                        </span>
                    </Link>
                </div>

                {}
                <nav className="flex-1 space-y-1.5 px-4 py-6">
                    <p className="px-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
                        Main Menu
                    </p>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? 'bg-slate-800 text-white shadow-sm shadow-slate-700/50'
                                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`h-5 w-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                                    {item.label}
                                    {isActive && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-400" />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {}
                <div className="border-t border-slate-800 p-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3 px-4 py-4 rounded-2xl bg-slate-800 border border-slate-700">
                            <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                                {user?.name ? user.name.substring(0, 2).toUpperCase() : 'M'}
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-semibold text-white truncate">
                                    {user?.name || 'Manager'}
                                </p>
                                <p className="text-xs text-slate-400 truncate">
                                    {user?.email || 'manager@example.com'}
                                </p>
                            </div>
                        </div>
                        {user?.id && (
                            <button
                                onClick={copyManagerId}
                                className="px-3 py-2 text-xs font-medium text-indigo-300 bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-700 hover:text-indigo-200 hover:border-indigo-500 transition-all duration-200 flex items-center justify-center gap-2 group"
                                title="Click to copy Manager ID"
                            >
                                <span className="truncate">ID: {user.id}</span>
                                <svg className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            {}
            <div className="flex flex-1 flex-col overflow-hidden">
                {}
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
                    <div>
                        <h1 className="text-sm font-medium text-slate-500 uppercase tracking-widest">Workspace</h1>
                        <p className="text-lg font-bold text-slate-900">{getPageTitle()}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="h-8 w-[1px] bg-slate-200 mx-2" />
                        <LogoutButton />
                    </div>
                </header>

                {}
                <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="mx-auto max-w-6xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default memo(ManagerLayout);
