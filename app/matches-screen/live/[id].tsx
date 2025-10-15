// matches-screen/live/[id].tsx
// Live match screen where actual kendama gameplay happens
// Features dual camera feeds, real-time chat, and different layouts for players vs spectators
// This is the core gameplay experience of the app

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Camera, CameraView } from "expo-camera";
import Button from "../../../components/Button";
import { useMatches } from "../context/MatchesContext";

// Interface for chat message structure
interface ChatMessage {
    id: string;                    // Unique identifier for each message
    username: string;              // Name of user who sent the message
    message: string;               // Content of the message
    timestamp: Date;               // When the message was sent
}

export default function LiveMatchScreen() {
    // Extract match ID from URL parameters
    const { id } = useLocalSearchParams<{ id: string }>();
    
    // Get matches data from global context
    const { matches } = useMatches();
    const match = matches.find((m) => m.id === id);
    
    const router = useRouter();
    
    // State for camera permissions
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    
    // State for chat functionality
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [messageInput, setMessageInput] = useState("");
    
    // State to track if user is spectating or playing
    const [isSpectator, setIsSpectator] = useState(false);
    
    // Reference to camera component for potential future controls
    const cameraRef = useRef<CameraView>(null);

    // Request camera permissions when component mounts
    useEffect(() => {
        (async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === "granted");
        })();
    }, []);

    // Determine user role (player or spectator) based on match state
    useEffect(() => {
        if (match) {
            // User is spectator if match is full (has maximum players)
            setIsSpectator(match.players.length >= match.maxPlayers);
        }
    }, [match]);

    // Handle sending a new chat message
    const handleSendMessage = () => {
        if (messageInput.trim()) {
            const newMessage: ChatMessage = {
                id: Date.now().toString(),          // Simple ID generation using timestamp
                username: "User",                   // TODO: Replace with actual user data
                message: messageInput,
                timestamp: new Date(),
            };
            
            // Add new message to chat history
            setChatMessages([...chatMessages, newMessage]);
            setMessageInput("");                    // Clear input field
        }
    };

    // Handle ending the match and returning to matches list
    const handleEndMatch = () => {
        // TODO: Add logic to properly end match, update match state, notify other players
        router.push("./matches-screen");
    };

    // Handle case where match doesn't exist
    if (!match) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-xl">Match not found</Text>
            </SafeAreaView>
        );
    }

    // Show loading state while requesting camera permission
    if (hasPermission === null) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text>Requesting camera permission...</Text>
            </SafeAreaView>
        );
    }

    // Show error state if camera permission denied
    if (hasPermission === false) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-center px-4">
                    Camera permission is required to participate in matches
                </Text>
                <Button
                    label="Go Back"
                    color="red"
                    onPress={() => router.back()}
                    className="mt-4"
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-900">
            {/* KeyboardAvoidingView ensures chat input stays visible when keyboard opens */}
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                {/* Match Information Header */}
                <View className="bg-indigo-600 p-3">
                    <Text className="text-white text-xl font-bold text-center">
                        {match.name}
                    </Text>
                    <Text className="text-white text-sm text-center">
                        {match.difficulty} • {match.players.length}/{match.maxPlayers} Players
                    </Text>
                </View>

                {/* Camera Feeds Section - Layout changes based on user role */}
                <View className="flex-1">
                    {!isSpectator ? (
                        // PLAYER VIEW: Split screen with opponent's feed on top, user's feed on bottom
                        <View className="flex-1 flex-col">
                            {/* Opponent's Camera Feed (Top Half) */}
                            <View className="flex-1 bg-gray-800 border-b-2 border-gray-700">
                                <Text className="absolute top-2 left-2 z-10 text-white bg-black/50 px-2 py-1 rounded">
                                    Opponent
                                </Text>
                                {/* Placeholder for opponent's video stream */}
                                {/* TODO: Integrate with real video streaming service */}
                                <View className="flex-1 items-center justify-center">
                                    <Text className="text-gray-400">
                                        Waiting for opponent...
                                    </Text>
                                </View>
                            </View>

                            {/* User's Camera Feed (Bottom Half) */}
                            <View className="flex-1 bg-gray-800">
                                <Text className="absolute top-2 left-2 z-10 text-white bg-black/50 px-2 py-1 rounded">
                                    You
                                </Text>
                                {/* Live camera feed from user's device */}
                                <CameraView
                                    ref={cameraRef}
                                    style={{ flex: 1 }}
                                    facing="front"              // Front camera for kendama tricks
                                />
                            </View>
                        </View>
                    ) : (
                        // SPECTATOR VIEW: Side-by-side camera feeds of both players
                        <View className="flex-1 flex-row">
                            {/* Player 1 Camera Feed */}
                            <View className="flex-1 bg-gray-800 border-r border-gray-700">
                                <Text className="absolute top-2 left-2 z-10 text-white bg-black/50 px-2 py-1 rounded">
                                    Player 1
                                </Text>
                                {/* Placeholder for player 1's video stream */}
                                <View className="flex-1 items-center justify-center">
                                    <Text className="text-gray-400">Loading...</Text>
                                </View>
                            </View>

                            {/* Player 2 Camera Feed */}
                            <View className="flex-1 bg-gray-800">
                                <Text className="absolute top-2 left-2 z-10 text-white bg-black/50 px-2 py-1 rounded">
                                    Player 2
                                </Text>
                                {/* Placeholder for player 2's video stream */}
                                <View className="flex-1 items-center justify-center">
                                    <Text className="text-gray-400">Loading...</Text>
                                </View>
                            </View>
                        </View>
                    )}
                </View>

                {/* Live Chat Section */}
                <View className="h-64 bg-gray-800 border-t-2 border-gray-700">
                    <View className="flex-1 p-2">
                        {/* Chat header with spectator indicator */}
                        <Text className="text-white font-bold mb-2">
                            Live Chat {isSpectator && "(Spectator)"}
                        </Text>
                        
                        {/* Scrollable message list */}
                        <ScrollView className="flex-1 bg-gray-900 rounded-lg p-2">
                            {chatMessages.map((msg) => (
                                <View key={msg.id} className="mb-2">
                                    <Text className="text-white">
                                        {/* Username in indigo, message in white */}
                                        <Text className="font-bold text-indigo-400">
                                            {msg.username}:{" "}
                                        </Text>
                                        {msg.message}
                                    </Text>
                                </View>
                            ))}
                            
                            {/* Empty state message */}
                            {chatMessages.length === 0 && (
                                <Text className="text-gray-500 text-center">
                                    No messages yet. Start chatting!
                                </Text>
                            )}
                        </ScrollView>
                    </View>

                    {/* Chat Input Area */}
                    <View className="flex-row p-2 gap-2">
                        <TextInput
                            value={messageInput}
                            onChangeText={setMessageInput}
                            placeholder="Type a message..."
                            placeholderTextColor="#9CA3AF"
                            className="flex-1 bg-gray-700 text-white rounded-lg px-3 py-2"
                            onSubmitEditing={handleSendMessage}   // Send on Enter key
                        />
                        <Button
                            label="Send"
                            color="indigo"
                            onPress={handleSendMessage}
                            className="px-4"
                        />
                    </View>
                </View>

                {/* Control Buttons */}
                <View className="bg-gray-800 p-3 flex-row gap-2">
                    <View className="flex-1">
                        <Button
                            label={isSpectator ? "Leave" : "End Match"}    // Different text for spectators vs players
                            color="red"
                            onPress={handleEndMatch}
                        />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}