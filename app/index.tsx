import { SafeAreaView, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { User } from 'lucide-react-native'; // Icon for the profile button
import { useState } from 'react';

export default function HomeScreen() {
    const router = useRouter();

    // shows the profile circle always (usestate: true)
    const [showProfileCircle, setShowProfileCircle] = useState(true);

    const goToProfile = () => {
        router.push('/profile');
    };

    return (
        <View className="flex-1">
            { }
            <LinearGradient
                colors={['#eff6ff', '#f5f3ff']}
                className="flex-1"
            >
                <SafeAreaView className="flex-1">
                    <View className="flex-1 items-center justify-center p-4">
                        {/* Content Container */}
                        <View className="text-center w-full max-w-md">
                            <Text className="text-6xl font-bold text-gray-800 mb-4 text-center">
                                Welcome!
                            </Text>

                            <Text className="text-xl text-gray-600 mb-8 text-center">
                                Placeholder text
                            </Text>

                            {/* Navigation Buttons */}
                            <View className="space-y-4 mb-8">
                                <TouchableOpacity
                                    onPress={() => router.push('./leaderboard')}
                                    className="w-full px-6 py-4 bg-blue-600 rounded-lg shadow-md"
                                >
                                    <Text className="text-white font-semibold text-lg text-center">
                                        Go to Leaderboard
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => router.push('/matches-screen')}
                                    className="w-full px-6 py-4 bg-purple-600 rounded-lg shadow-md"
                                >
                                    <Text className="text-white font-semibold text-lg text-center">
                                        Go to Matches
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => router.push('/(auth)/SignIn')}
                                    className="w-full px-6 py-4 bg-gray-700 rounded-lg shadow-md"
                                >
                                    <Text className="text-white font-semibold text-lg text-center">
                                        Go to Sign In
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <Text className="text-sm text-gray-500 text-center">Bottom placeholder</Text>
                            <Text className="text-xs text-gray-400 mt-4 text-center">
                                Click the profile icon in the bottom right to view your profile
                            </Text>
                        </View>
                    </View>

                    {/* Floating Profile Action Button */}
                    {showProfileCircle && (
                        <TouchableOpacity
                            onPress={() => router.push('/(auth)/ProfilePage')}
                            className="absolute bottom-8 right-8 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg z-50"
                        >
                            <User size={32} color="white" />
                        </TouchableOpacity>
                    )}
                </SafeAreaView>
            </LinearGradient>
        </View>
    );
}