import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import RootLayout from '../layouts/root.layout';
import EmployeeLayout from '../layouts/employee.layout';
import ManagerLayout from '../layouts/manager.layout';
import FinanceLayout from '../layouts/finance.layout';
import { PageLoader } from '../components/common/PageLoader';
import { RouteError } from '../components/common/RouteError';
import { NotFoundPage } from '../components/common/NotFoundPage';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { RequireAuth } from '../components/common/RequireAuth';
import { RequireRole } from '../components/common/RequireRole';
import { useAuthInit } from '../features/auth/hooks/useAuthInit';
import { UserRole } from '../types/auth';

const LoginPage = lazy(() => import('../pages/auth/login.page'));
const RegisterPage = lazy(() => import('../pages/auth/register.page'));
const EmployeeDashboard = lazy(() => import('../features/dashboard/pages/employeeDashboard.page'));
const ManagerDashboard = lazy(() => import('../features/dashboard/pages/managerDashboard.page'));
const FinanceDashboard = lazy(() => import('../features/finance/pages/financeDashboard.page'));

const AuthWrapper = () => {
    useAuthInit();
    return <Outlet />;
};

export const router = createBrowserRouter([
    {
        element: <AuthWrapper />,
        errorElement: <ErrorBoundary><RouteError /></ErrorBoundary>,
        children: [

            {
                path: '/',
                element: <RootLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="/login" replace />,
                    },
                    {
                        path: 'login',
                        element: (
                            <Suspense fallback={<PageLoader />}>
                                <LoginPage />
                            </Suspense>
                        ),
                    },
                    {
                        path: 'register',
                        element: (
                            <Suspense fallback={<PageLoader />}>
                                <RegisterPage />
                            </Suspense>
                        ),
                    },
                ],
            },

            {
                path: 'employee',
                element: <RequireAuth />,
                children: [
                    {
                        element: <RequireRole allowedRoles={[UserRole.EMPLOYEE]} />,
                        children: [
                            {
                                element: <EmployeeLayout />,
                                children: [
                                    {
                                        path: 'dashboard',
                                        element: (
                                            <Suspense fallback={<PageLoader />}>
                                                <EmployeeDashboard />
                                            </Suspense>
                                        ),
                                    },
                                ],
                            }
                        ]
                    }
                ],
            },

            {
                path: 'manager',
                element: <RequireAuth />,
                children: [
                    {
                        element: <RequireRole allowedRoles={[UserRole.MANAGER]} />,
                        children: [
                            {
                                element: <ManagerLayout />,
                                children: [
                                    {
                                        path: 'dashboard',
                                        element: (
                                            <Suspense fallback={<PageLoader />}>
                                                <ManagerDashboard />
                                            </Suspense>
                                        ),
                                    },
                                ],
                            }
                        ]
                    }
                ],
            },

            {
                path: 'finance',
                element: <RequireAuth />,
                children: [
                    {
                        element: <RequireRole allowedRoles={[UserRole.FINANCE]} />,
                        children: [
                            {
                                element: <FinanceLayout />,
                                children: [
                                    {
                                        path: 'dashboard',
                                        element: (
                                            <Suspense fallback={<PageLoader />}>
                                                <FinanceDashboard />
                                            </Suspense>
                                        ),
                                    },
                                ],
                            }
                        ]
                    }
                ],
            },

            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
