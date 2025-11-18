import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// API configuration
const API_BASE_URL = 'http://localhost:3001/api';

const CreateAccount = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

    const validateForm = () => {
        const errors: { [key: string]: string } = {};

        // Username validation
        if (!formData.username.trim()) {
            errors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            errors.username = 'Username must be at least 3 characters';
        } else if (formData.username.length > 50) {
            errors.username = 'Username must be less than 50 characters';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        } else if (formData.email.length > 255) {
            errors.email = 'Email must be less than 255 characters';
        }

        // Password validation
        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        } else if (formData.password.length > 255) {
            errors.password = 'Password must be less than 255 characters';
        }

        // Confirm password validation
        if (!formData.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({...prev, [field]: value}));
        // Clear validation error for this field when user starts typing
        if (validationErrors[field]) {
            setValidationErrors(prev => {
                const newErrors = {...prev};
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const handleSubmit = async () => {
        setError(null);

        // Validate form
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            // Call your backend API to create account
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: formData.username.trim(),
                    email: formData.email.trim().toLowerCase(),
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed. Please try again.');
            }

            // Account Created Successfully
            console.log('Account created successfully:', data);

            // Store the user data
            if (data.user) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }

            // If your API sends a token, store it
            if (data.token) {
                localStorage.setItem('authToken', data.token);
            }

            // Navigate to homepage or show success message
            window.location.replace('/');

        } catch (err: any) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !isLoading) {
            handleSubmit();
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-white px-5">
            <div className="w-full max-w-md">
                <h1 className="text-5xl font-bold text-black mb-10 text-center">Create Account</h1>

                {/* Username Field */}
                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={formData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        onKeyPress={handleKeyPress}
                        className={`w-full px-4 py-4 text-base bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                            validationErrors.username
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        autoComplete="username"
                        disabled={isLoading}
                    />
                    {validationErrors.username && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.username}</p>
                    )}
                </div>

                {/* Email Field */}
                <div className="mb-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        onKeyPress={handleKeyPress}
                        className={`w-full px-4 py-4 text-base bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                            validationErrors.email
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        autoComplete="email"
                        disabled={isLoading}
                    />
                    {validationErrors.email && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>
                    )}
                </div>

                {/* Password Field */}
                <div className="relative mb-4">
                    <input
                        type={isPasswordVisible ? 'text' : 'password'}
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        onKeyPress={handleKeyPress}
                        className={`w-full px-4 py-4 text-base bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                            validationErrors.password
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        autoComplete="new-password"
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
                    {validationErrors.password && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.password}</p>
                    )}
                </div>

                {/* Confirm Password Field */}
                <div className="relative mb-4">
                    <input
                        type={isConfirmPasswordVisible ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        onKeyPress={handleKeyPress}
                        className={`w-full px-4 py-4 text-base bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                            validationErrors.confirmPassword
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                        }`}
                        autoComplete="new-password"
                        disabled={isLoading}
                    />
                    <button
                        type="button"
                        onClick={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        aria-label={isConfirmPasswordVisible ? "Hide password" : "Show password"}
                    >
                        {isConfirmPasswordVisible ? <Eye size={22} /> : <EyeOff size={22} />}
                    </button>
                    {validationErrors.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.confirmPassword}</p>
                    )}
                </div>

                {/* General Error Message */}
                {error && (
                    <p className="text-red-500 text-sm text-center mb-4">{error}</p>
                )}

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-5 rounded-lg text-lg font-bold mt-5 mb-8 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* Sign In Link */}
                <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">
                        Already have an account?
                    </p>
                    <a href="/sign-in" className="text-black text-sm font-bold hover:text-gray-700">
                        SIGN IN
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CreateAccount;