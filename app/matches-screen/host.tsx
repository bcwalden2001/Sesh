// matches-screen/host.tsx
// This screen allows users to create and host a new kendama match
// Users can configure match settings like name, difficulty, privacy, and password

import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import HostButton from "./components/HostButton";
import { useMatches } from "./context/MatchesContext";

export default function HostMatchScreen() {
    // State variables for match configuration
    const [matchName, setMatchName] = useState("");          // User-defined match name
    const [difficulty, setDifficulty] = useState("Casual");  // Skill level: Casual, Intermediate, Competitive
    const [isPrivate, setIsPrivate] = useState(false);       // Whether match requires password
    const [password, setPassword] = useState("");            // Password for private matches
    
    const { addMatch } = useMatches();                       // Function to add match to global state
    const router = useRouter();

    // Handle creating and starting the match
    const handleHost = () => {
        // Validate match name is not empty
        if (!matchName.trim()) {
            alert("Please enter a match name");
            return;
        }
        
        // Validate password for private matches
        if (isPrivate && !password.trim()) {
            alert("Please enter a password for a private match");
            return;
        }

        // Generate unique match ID using timestamp
        const matchId = Date.now().toString();
        
        // Add the new match to the global matches list
        addMatch({
            id: matchId,
            name: matchName,
            difficulty,
            privacy: isPrivate ? "Private" : "Public",       // Convert boolean to string
            password: isPrivate ? password : null,           // Only store password if private
        });

        // Navigate directly to the live match screen to start hosting
        // @ts-ignore - TypeScript warning for dynamic route navigation
        router.push(`/matches-screen/live/${matchId}`);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl font-bold mb-6 text-black">Host Match</Text>

            {/* Match Name Input Section */}
            <Text className="text-lg mb-2 text-black">Match Name</Text>
            <TextInput
                value={matchName}
                onChangeText={setMatchName}
                placeholder="Enter match name"
                maxLength={30}                                  // Limit to prevent overly long names
                className="border border-gray-300 rounded-lg p-3 mb-1 bg-white text-black"
            />
            {/* Character counter to help users stay within limit */}
            <Text className="text-gray-500 text-sm mb-4">
                {matchName.length} / 30 characters
            </Text>

            {/* Difficulty Selection Buttons */}
            <Text className="text-lg mb-2 text-black">Difficulty</Text>
            <View className="flex-col space-y-2 mb-4">
                {["Casual", "Intermediate", "Competitive"].map((level) => (
                    <HostButton
                        key={level}
                        label={level}
                        selected={difficulty === level}        // Highlight currently selected difficulty
                        onPress={() => setDifficulty(level)}   // Update difficulty when pressed
                    />
                ))}
            </View>

            {/* Private Match Toggle */}
            <View className="flex-row items-center justify-between mb-4">
                <Text className="text-lg text-black">Private Match</Text>
                <HostButton
                    label={isPrivate ? "ON" : "OFF"}          // Display current state
                    selected={isPrivate}                       // Style based on current state
                    onPress={() => setIsPrivate(!isPrivate)}   // Toggle private/public
                />
            </View>

            {/* Password Input - Only shown if private match is enabled */}
            {isPrivate && (
                <>
                    <Text className="text-lg mb-2 text-black">Password</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Enter password"
                        secureTextEntry                         // Hide password text for security
                        className="border border-gray-300 rounded-lg p-3 mb-4 bg-white text-black"
                    />
                </>
            )}

            {/* Action Buttons */}
            {/* Primary action: Create and start the match */}
            <HostButton label="Create Match" selected onPress={handleHost} />
            
            {/* Secondary action: Go back without creating match */}
            <View className="mt-6">
                <HostButton label="Cancel" selected={false} onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
