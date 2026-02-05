import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';

export const useAuthInit = () => {
    const dispatch = useDispatch();
    const initialized = useRef(false);

    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
            const token = localStorage.getItem('token');
            const userStr = localStorage.getItem('user');

            if (token && userStr) {
                try {
                    JSON.parse(userStr);
                } catch (e) {
                    console.error("Failed to parse user from local storage", e);
                    localStorage.removeItem('token');
                    localStorage.removeItem('refreshToken');
                    localStorage.removeItem('user');
                }
            }
        }
    }, [dispatch]);
};
