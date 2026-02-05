import { useNavigate } from 'react-router-dom';
import { useLogoutMutation } from '../authApi';
import toast from 'react-hot-toast';

export const LogoutButton = () => {
    const navigate = useNavigate();
    const [logout, { isLoading }] = useLogoutMutation();

    const handleLogout = async () => {
        try {
            await logout().unwrap();
            toast.success('Logged out successfully');
        } catch (error) {
            console.error('Logout error:', error);

            toast.error('Logged out (server error)');
        } finally {
            navigate('/login');
        }
    };

    return (
        <button
            onClick={handleLogout}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 hover:text-red-700 hover:border-red-300 transition-all duration-200 hover:shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Logging out...' : 'Logout'}
        </button>
    );
};
