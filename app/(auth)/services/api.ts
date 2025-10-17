const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
    auth: {
        login: async (email: string, password: string) => {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Login failed');
            }

            return response.json();
        },

        register: async (username: string, email: string, password: string) => {
            // TODO Similar structure for registration
        },
    },
};