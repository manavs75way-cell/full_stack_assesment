import { memo, useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LogoutButton } from '../features/auth/components/LogoutButton';
import {
    LayoutDashboard,
    ReceiptIndianRupee,
    UserCircle,
    ShieldCheck
} from 'lucide-react';

const EmployeeLayout = () => {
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
        if (path.includes('expenses')) return 'Expense Management';
        if (path.includes('profile')) return 'Account Settings';
        return 'Employee Portal';
    };

    const navItems = [
        { to: '/employee/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/employee/expenses', label: 'My Expenses', icon: ReceiptIndianRupee },
        { to: '/employee/profile', label: 'Profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50/50">
            <aside className="hidden w-72 flex-col border-r border-slate-200 bg-white md:flex">
                <div className="container mx-auto h-16 px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-200">
                            <ShieldCheck className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-slate-900">
                            ESY<span className="text-indigo-600">System</span>
                        </span>
                    </Link>
                </div>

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
                                    ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100/50'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                                    {item.label}
                                    {isActive && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-600" />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="border-t border-slate-100 p-4">
                    <div className="flex items-center gap-3 px-4 py-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                            {user?.name ? user.name.substring(0, 2).toUpperCase() : 'U'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                                {user?.name || 'User'}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                                {user?.email || 'user@example.com'}
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            <div className="flex flex-1 flex-col overflow-hidden">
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

                <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="mx-auto max-w-6xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default memo(EmployeeLayout);