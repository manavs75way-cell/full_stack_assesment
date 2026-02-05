import { Navigate, Outlet } from 'react-router-dom';
import { UserRole } from '../../types/auth';

interface RequireRoleProps {
    allowedRoles: UserRole[];
}

export const RequireRole = ({ allowedRoles }: RequireRoleProps) => {
    const userStr = localStorage.getItem('user');
    let userRole: UserRole | null = null;

    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            userRole = user.role;
        } catch (e) {
            console.error("Failed to parse user role", e);
        }
    }

    if (!userRole || !allowedRoles.includes(userRole)) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};
