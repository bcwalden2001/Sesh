// matches-screen/confirm/[id].tsx
// Confirmation screen shown when a user wants to join a match from the lobby
// Displays match details and handles password verification for private matches
// Users can join as players (if space available) or spectators (if match is full)

import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import HostButton from "../components/HostButton";
import { useMatches } from "../context/MatchesContext";

export default function ConfirmJoinScreen() {
    // Extract match ID from URL parameters (e.g., /confirm/123 -> id = "123")
    const { id } = useLocalSearchParams<{ id: string }>();
    
    // Get matches data and join functions from context
    const { matches, joinPlayer, joinSpectator } = useMatches();
    
    // Find the specific match using the ID from URL
    const match = matches.find((m) => m.id === id);
    
    const router = useRouter();
    const [password, setPassword] = useState("");    // State for password input

    // Handle case where match doesn't exist (invalid ID or match was deleted)
    if (!match) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-xl">Match not found</Text>
            </SafeAreaView>
        );
    }

    // Determine if match is full and user can only spectate
    const isFull = match.players.length >= match.maxPlayers;
    const canJoinPlayer = !isFull;  // Can join as player only if not full

    // Handle the join process
    const handleJoin = () => {
        if (canJoinPlayer) {
            // Trying to join as a player
            
            // Check password for private matches
            if (match.privacy === "Private" && match.password !== password) {
                alert("Incorrect password!");
                return;  // Stop execution if password is wrong
            }
            
            // Attempt to join as player (returns true if successful)
            const joinSuccess = joinPlayer(match.id, "Player"); // TODO: Replace "Player" with actual user ID/name
            if (joinSuccess) {
                alert(`Joined ${match.name} as a player!`);
                // Navigate to live match after successfully joining
                router.push(`/matches-screen/live/${match.id}`);
            } else {
                alert("Failed to join match. It may be full.");
            }
        } else {
            // Match is full, join as spectator instead
            joinSpectator(match.id, "Spectator"); // TODO: Replace "Spectator" with actual user ID/name
            alert(`Joined ${match.name} as a spectator!`);
            // Navigate to live match as spectator
            router.push(`/matches-screen/live/${match.id}`);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl font-bold mb-6">Confirm Join</Text>
            
            {/* Display match information for user review */}
            <Text className="text-lg mb-2">Match: {match.name}</Text>
            <Text className="text-lg mb-2">Difficulty: {match.difficulty}</Text>
            <Text className="text-lg mb-4">
                Players: {match.players.join(", ")} ({match.players.length}/{match.maxPlayers})
            </Text>
            <Text className="text-lg mb-4">Privacy: {match.privacy}</Text>

            {/* Password input - only shown for private matches when joining as player */}
            {canJoinPlayer && match.privacy === "Private" && (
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

            {/* Join button - text changes based on availability */}
            <HostButton
                label={canJoinPlayer ? "Join as Player" : "Join as Spectator"}
                selected                               // Highlighted style for primary action
                onPress={handleJoin}
            />

            {/* Cancel button to go back without joining */}
            <View className="mt-4">
                <HostButton label="Cancel" selected={false} onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
