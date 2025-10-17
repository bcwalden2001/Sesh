import React, { useState } from 'react';
import { User, Settings, ChevronLeft, Eye, EyeOff } from 'lucide-react';
import SignInScreen from "./SignIn";

const ProfilePage = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
    <ChevronLeft size={28} />
    </button>
    <h1 className="text-2xl font-bold">Profile</h1>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
    <Settings size={28} />
    </button>
    </div>

    <div className="px-5 py-8">
    <div className="flex flex-col items-center mb-6">
    <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mb-4">
    <User size={64} className="text-gray-400" />
        </div>
        <button className="px-6 py-3 border-2 border-black rounded-full font-semibold hover:bg-gray-50 transition-colors">
        View Progression
    </button>
    </div>

    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
    <h2 className="text-xl font-bold mb-4 text-center">Achievements</h2>
        <div className="flex justify-center gap-4">
    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center">
    <div className="w-8 h-6 bg-white opacity-50 rounded"></div>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
    <div className="w-8 h-6 bg-white opacity-50 rounded"></div>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
    <div className="w-8 h-6 bg-white opacity-50 rounded"></div>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
    <div className="w-8 h-6 bg-white opacity-50 rounded"></div>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center">
    <div className="w-8 h-6 bg-white opacity-50 rounded"></div>
        </div>
        </div>
        </div>

        <div className="space-y-4 mb-6">
    <ProfileField label="Display name" value="John Kendama" />
    <ProfileField label="Username" value="johnkendama123" />
    <ProfileField label="Email" value="johnkendama@email.com" />
    <ProfileField label="Password" value="••••••••" />
        </div>

        <button className="w-full py-4 border-2 border-black rounded-full font-bold text-lg hover:bg-gray-50 transition-colors">
        GO PREMIUM
    </button>
    </div>

    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
    <div className="max-w-2xl mx-auto flex justify-around py-4">
    <button className="flex flex-col items-center gap-1">
    <div className="relative">
    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
    <div className="w-0 h-0 border-l-8 border-l-transparent border-b-12 border-b-white border-r-8 border-r-transparent transform rotate-90"></div>
        </div>
        <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded font-bold">LIVE</span>
        </div>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-black transition-colors">
    <div className="w-8 h-8 bg-black rounded"></div>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-black transition-colors">
    <div className="w-8 h-8">
    <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 2L3 6v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6l-3-4H6zm0 2h12l2.5 3.5H3.5L6 4zm-1 5.5h14V20H5V9.5z"/>
        </svg>
        </div>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-black transition-colors">
    <div className="w-8 h-8">
    <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
        </svg>
        </div>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-black transition-colors">
    <div className="w-8 h-8">
    <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
        </svg>
        </div>
        </button>
        </div>
        </div>
        </div>
        </div>
);
};

const ProfileField = ({ label, value }) => (
    <div className="flex justify-between items-center py-2">
    <span className="text-gray-700 font-medium">{label}</span>
        <span className="text-black font-semibold">{value}</span>
    </div>
);

export default ProfilePage;