// matches-screen/join/[id].tsx
// Alternative join screen for matches (similar to confirm/[id].tsx but with different UI components)
// This screen shows match details and allows users to join as players or spectators
// Note: This appears to be a duplicate flow - consider consolidating with confirm/[id].tsx

import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import Button from "../../../components/Button";        // Uses different Button component than confirm screen
import { useMatches } from "../context/MatchesContext";

export default function JoinMatchScreen() {
    // Extract match ID from URL parameters (e.g., /join/123 -> id = "123")
    const { id } = useLocalSearchParams<{ id: string }>();
    
    // Get matches data from global context
    const { matches } = useMatches();
    
    // Find the specific match using the ID
    const match = matches.find((m) => m.id === id);
    
    const router = useRouter();
    const [password, setPassword] = useState("");    // State for password input

    // Handle case where match doesn't exist
    if (!match) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-xl">Match not found</Text>
            </SafeAreaView>
        );
    }

    // Determine if user will be spectating (when match is full)
    const isSpectating = match.players.length >= match.maxPlayers;

    // Handle join process
    const handleJoin = () => {
        if (!isSpectating) {
            // Joining as a player
            
            // Verify password for private matches
            if (match.privacy === "Private" && match.password !== password) {
                alert("Incorrect password!");
                return;  // Stop execution if password is wrong
            }
            alert(`Joined ${match.name} as a player!`);
        } else {
            // Joining as a spectator (no password required for spectating)
            alert(`Joined ${match.name} as a spectator!`);
        }
        
        // Navigate back to matches list
        // @ts-ignore - TypeScript warning for navigation
        router.push("/matches-screen");
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            {/* Dynamic title based on join type */}
            <Text className="text-2xl font-bold mb-6">
                {isSpectating ? "Spectating" : "Join"} {match.name}
            </Text>
            
            {/* Display match information */}
            <Text className="text-lg mb-2">Difficulty: {match.difficulty}</Text>
            <Text className="text-lg mb-4">
                Players: {match.players.join(", ")} ({match.players.length}/{match.maxPlayers})
            </Text>
            <Text className="text-lg mb-4">Privacy: {match.privacy}</Text>

            {/* Password input - only shown for private matches when joining as player */}
            {!isSpectating && match.privacy === "Private" && (
                <>
                    <Text className="text-lg mb-2">Enter Password</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        secureTextEntry                    // Hide password text for security
                        className="border border-gray-300 rounded-lg p-3 bg-white mb-4"
                    />
                </>
            )}

            {/* Join button with different colors based on join type */}
            <Button
                label={isSpectating ? "Spectate Match" : "Join Match"}
                color={isSpectating ? "gray" : "green"}    // Gray for spectating, green for playing
                onPress={handleJoin}
            />
            
            {/* Cancel button */}
            <View className="mt-4">
                <Button label="Cancel" color="red" onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
