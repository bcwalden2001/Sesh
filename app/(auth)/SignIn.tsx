import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// This component now uses standard web navigation instead of expo-router.
const SignInScreen = () => {
    // We replace the useRouter hook with direct browser navigation.
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleSubmit = () => {
        if (!email.trim() || !password.trim()) {
            // In a real app, you'd show a more elegant error message here.
            alert('Please enter both email and password.');
            return;
        }

        // --- Authentication logic would go here ---
        // For example, you would call your backend API to verify credentials.
        // If the login is successful, you navigate the user.

        console.log('Signing in with:', { email });

        // This line navigates the user to the homepage.
        // window.location.replace() is used to prevent the user from
        // going back to the sign-in screen using the browser's back button.
        window.location.replace('/');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-white px-5">
            <div className="w-full max-w-md">
                <h1 className="text-5xl font-bold text-black mb-10 text-center">Sign In</h1>

                <div>
                    <div className="mb-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-4 text-base bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            autoComplete="email"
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
                        />
                        <button
                            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                        >
                            {isPasswordVisible ? <Eye size={22} /> : <EyeOff size={22} />}
                        </button>
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-blue-600 text-white py-5 rounded-lg text-lg font-bold mt-5 mb-8 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Sign In
                    </button>

                    <div className="text-center">
                        <button className="text-gray-500 text-sm mb-5 hover:text-gray-700 block mx-auto">
                            Forgot password?
                        </button>
                        <button className="text-black text-sm font-bold hover:text-gray-700">
                            CREATE ACCOUNT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignInScreen;