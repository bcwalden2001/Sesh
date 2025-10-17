// app/(auth)/SignIn.tsx
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// API configuration
const API_BASE_URL = 'http://localhost:3001/api';

const SignInScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        if (!email.trim() || !password.trim()) {
            setError('Please enter both email and password.');
            setIsLoading(false);
            return;
        }

        try {
            // Call your backend API with the full URL
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed. Please try again.');
            }

            // Authentication Successful
            console.log('Sign in successful:', data);

            // Store the user data (you might want to use a state management solution)
            // For now, we'll use localStorage as a simple example
            if (data.user) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }

            // If your API sends a token, store it
            if (data.token) {
                localStorage.setItem('authToken', data.token);
            }

            // Navigate to homepage
            window.location.replace('/');

        } catch (err: any) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-white px-5">
            <div className="w-full max-w-md">
                <h1 className="text-5xl font-bold text-black mb-10 text-center">Sign In</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-4 text-base bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            autoComplete="email"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="relative mb-4">
                        <input
                            type={isPasswordVisible ? 'text' : 'password'}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-4 text-base bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            autoComplete="current-password"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                        >
                            {isPasswordVisible ? <Eye size={22} /> : <EyeOff size={22} />}
                        </button>
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center mb-4">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 text-white py-5 rounded-lg text-lg font-bold mt-5 mb-8 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>

                    <div className="text-center">
                        <a href="/forgot-password" className="text-gray-500 text-sm mb-5 hover:text-gray-700 block mx-auto">
                            Forgot password?
                        </a>
                        <a href="/create-account" className="text-black text-sm font-bold hover:text-gray-700">
                            CREATE ACCOUNT
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignInScreen;