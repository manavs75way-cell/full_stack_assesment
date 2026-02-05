import { memo, useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LogoutButton } from '../features/auth/components/LogoutButton';
import {
    LayoutDashboard,
    DollarSign,
    FileText,
    UserCircle,
    ShieldCheck
} from 'lucide-react';

const FinanceLayout = () => {
    const location = useLocation();
    const [user, setUser] = useState<{ name: string; email: string; role?: string } | null>(null);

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

    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('dashboard')) return 'Dashboard Overview';
        if (path.includes('reimbursements')) return 'Reimbursement Processing';
        if (path.includes('reports')) return 'Financial Reports';
        if (path.includes('profile')) return 'Account Settings';
        return 'Finance Portal';
    };

    const navItems = [
        { to: '/finance/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/finance/reimbursements', label: 'Reimbursements', icon: DollarSign },
        { to: '/finance/reports', label: 'Reports', icon: FileText },
        { to: '/finance/profile', label: 'Profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50/50">
            {}
            <aside className="hidden w-72 flex-col border-r border-emerald-800 bg-emerald-900 md:flex">
                {}
                <div className="container mx-auto h-16 px-6 flex justify-between items-center border-b border-emerald-800">
                    <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-emerald-950/50">
                            <ShieldCheck className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-white">
                            ESY<span className="text-emerald-300">System</span>
                        </span>
                    </Link>
                </div>

                {}
                <nav className="flex-1 space-y-1.5 px-4 py-6">
                    <p className="px-4 text-[11px] font-semibold uppercase tracking-wider text-emerald-300/70 mb-4">
                        Main Menu
                    </p>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? 'bg-emerald-800 text-white shadow-sm shadow-emerald-700/50'
                                    : 'text-emerald-100 hover:bg-emerald-800/50 hover:text-white'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`h-5 w-5 ${isActive ? 'text-emerald-300' : 'text-emerald-400'}`} />
                                    {item.label}
                                    {isActive && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-300" />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {}
                <div className="border-t border-emerald-800 p-4">
                    <div className="flex items-center gap-3 px-4 py-4 rounded-2xl bg-emerald-800 border border-emerald-700">
                        <div className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">
                            {user?.name ? user.name.substring(0, 2).toUpperCase() : 'F'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-semibold text-white truncate">
                                {user?.name || 'Finance User'}
                            </p>
                            <p className="text-xs text-emerald-200 truncate">
                                {user?.email || 'finance@example.com'}
                            </p>
                        </div>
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

export default memo(FinanceLayout);
