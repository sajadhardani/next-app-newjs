export const fetchUser = async () => {
    try {
        const response = await fetch('https://randomuser.me/api/?results=1&nat=us');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.results[0];
    } catch (error) {
        console.error('Error fetching user data:', error);
        throw error;
    }
};