import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import fetchUser from '../utils/fetchUser';

const useAuth = () => {
    const { user, setUser } = useContext(UserContext);

    const login = async () => {
        try {
            const userData = await fetchUser();
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
        } catch (error) {
            console.error('Failed to fetch user data:', error);
        }
    };

    return { user, login };
};

export default useAuth;

const { user } = useAuth();