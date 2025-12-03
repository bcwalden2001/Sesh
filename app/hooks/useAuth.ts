// import { useState } from 'react';
// import { api } from '/(auth)/services/api';
//
// export const useAuth = () => {
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);
//
//     const login = async (email: string, password: string) => {
//         setLoading(true);
//         setError(null);
//         try {
//             const data = await api.auth.login(email, password);
//             return data;
//         } catch (err: any) {
//             setError(err.message);
//             throw err;
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     return { login, loading, error };
// };