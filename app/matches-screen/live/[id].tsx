// matches-screen/live/[id].tsx
// Live match screen where actual kendama gameplay happens
// Features dual camera feeds, real-time chat, and different layouts for players vs spectators
// This is the core gameplay experience of the app

import React, { useState, useEffect, useRef } from "react";
<<<<<<< HEAD
import { View, Text, ScrollView, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from "react-native";
=======
import { View, Text, ScrollView, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
>>>>>>> 74f3841a (Fixed #29,#30,#31)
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

// Interface for tracking KEN game state
interface GameState {
    player1Letters: boolean[];     // Array of 3 booleans for K-E-N letters [K, E, N]
    player2Letters: boolean[];     // Array of 3 booleans for K-E-N letters [K, E, N]
    isGameEnded: boolean;          // Whether the game has ended
    winner: string | null;         // Winner player name, null if game ongoing
    loser: string | null;          // Loser player name, null if game ongoing
}

export default function LiveMatchScreen() {
    // Extract match ID from URL parameters
    const { id } = useLocalSearchParams<{ id: string }>();
    
    // Get matches data from global context
    const { matches, removeMatch } = useMatches();
    const match = matches.find((m) => m.id === id);
    
    const router = useRouter();
    
    // State for camera permissions
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    
    // State for chat functionality
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [messageInput, setMessageInput] = useState("");
    
    // State for KEN game mechanics
    const [gameState, setGameState] = useState<GameState>({
        player1Letters: [false, false, false], // K, E, N for player 1
        player2Letters: [false, false, false], // K, E, N for player 2
        isGameEnded: false,
        winner: null,
        loser: null,
    });
    
    // State to track if user is spectating or playing
    const [isSpectator, setIsSpectator] = useState(false);
    
    // State to track if user has scrolled up from the bottom
    const [showScrollToBottom, setShowScrollToBottom] = useState(false);
    
<<<<<<< HEAD
    // State to track recently clicked letters for animation
    const [recentlyClicked, setRecentlyClicked] = useState<{[key: string]: boolean}>({});
    
=======
>>>>>>> 74f3841a (Fixed #29,#30,#31)
    // Reference to camera component for potential future controls
    const cameraRef = useRef<CameraView>(null);
    
    // Reference to chat ScrollView for auto-scrolling
    const chatScrollViewRef = useRef<ScrollView>(null);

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
            // TODO: Implement proper user identification
            // For now, we'll determine spectator status based on whether the match is full
            // When user management is implemented, this should check if the current user
            // is in the players array or spectators array
            const currentUserIsInPlayers = match.players.includes("Host") || match.players.includes("Player");
            const matchIsFull = match.players.length >= match.maxPlayers;
            
            // User is spectator if they're not in the players list and match is full
            setIsSpectator(!currentUserIsInPlayers && matchIsFull);
        }
    }, [match]);

    // Auto-scroll chat to bottom when new messages are added
    useEffect(() => {
        if (chatMessages.length > 0 && chatScrollViewRef.current) {
            // Only auto-scroll if user is at the bottom (not scrolled up)
            // This prevents interrupting users who are reading older messages
            if (!showScrollToBottom) {
                setTimeout(() => {
                    chatScrollViewRef.current?.scrollToEnd({ animated: true });
                }, 100);
            }
        }
    }, [chatMessages, showScrollToBottom]);

    // Scroll to bottom when component mounts (if there are existing messages)
    useEffect(() => {
        if (chatMessages.length > 0) {
            // Slightly longer delay for initial scroll to ensure everything is rendered
            setTimeout(() => {
                chatScrollViewRef.current?.scrollToEnd({ animated: false });
            }, 300);
        }
    }, []); // Empty dependency array means this runs only once on mount

<<<<<<< HEAD
    // Handle game end detection
    useEffect(() => {
        if (gameState.isGameEnded && gameState.winner && gameState.loser) {
            // Add a chat message announcing the winner
            const gameEndMessage: ChatMessage = {
                id: `game-end-${Date.now()}`,
                username: "GAME",
                message: `🎉 ${gameState.winner} wins! ${gameState.loser} got all letters.`,
                timestamp: new Date(),
            };
            
            setChatMessages(prev => [...prev, gameEndMessage]);
            
            // Auto-scroll to show the game end message
            setTimeout(() => {
                chatScrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [gameState.isGameEnded, gameState.winner, gameState.loser]);

=======
>>>>>>> 74f3841a (Fixed #29,#30,#31)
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
            
            // Always scroll to bottom after sending a message (user initiated action)
            setTimeout(() => {
                chatScrollViewRef.current?.scrollToEnd({ animated: true });
                setShowScrollToBottom(false); // Hide scroll button since we're at bottom
            }, 50);
        }
    };

    // Handle ending the match and returning to matches list
    const handleEndMatch = () => {
<<<<<<< HEAD
        // If game is still ongoing, ask for confirmation
        if (!gameState.isGameEnded) {
            Alert.alert(
                "End Match",
                "Are you sure you want to end the match? The game is still in progress.",
                [
                    { text: "Cancel", style: "cancel" },
                    { 
                        text: "End Match", 
                        style: "destructive",
                        onPress: () => endMatchConfirmed()
                    }
                ]
            );
            return;
        }
        
        endMatchConfirmed();
    };

    const endMatchConfirmed = () => {
=======
>>>>>>> 74f3841a (Fixed #29,#30,#31)
        if (id) {
            // Remove the match from the context when it ends
            removeMatch(id);
        }
        
        // Navigate back to the matches lobby
        // Using replace instead of push to prevent going back to ended match
        router.replace("/matches-screen");
    };

    // Handle scroll events to show/hide scroll to bottom button
    const handleScroll = (event: any) => {
        const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
        const isAtBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
        setShowScrollToBottom(!isAtBottom && chatMessages.length > 0);
    };

    // Handle scroll to bottom button press
    const scrollToBottom = () => {
        chatScrollViewRef.current?.scrollToEnd({ animated: true });
        setShowScrollToBottom(false);
<<<<<<< HEAD
    };

    // Add a letter to the specified player (1 or 2)
    const addLetterToPlayer = (playerNumber: 1 | 2, letterIndex: 0 | 1 | 2) => {
        if (gameState.isGameEnded) return; // Don't allow changes if game is over

        // Add visual feedback for the clicked letter
        const clickKey = `${playerNumber}-${letterIndex}`;
        setRecentlyClicked(prev => ({ ...prev, [clickKey]: true }));
        
        // Remove the highlight after animation
        setTimeout(() => {
            setRecentlyClicked(prev => {
                const newState = { ...prev };
                delete newState[clickKey];
                return newState;
            });
        }, 300);

        setGameState(prev => {
            const newState = { ...prev };
            
            if (playerNumber === 1) {
                newState.player1Letters[letterIndex] = true;
                // Check if player 1 has all letters (loses)
                if (newState.player1Letters.every(letter => letter)) {
                    newState.isGameEnded = true;
                    newState.winner = "Player 2";
                    newState.loser = "Player 1";
                }
            } else {
                newState.player2Letters[letterIndex] = true;
                // Check if player 2 has all letters (loses)
                if (newState.player2Letters.every(letter => letter)) {
                    newState.isGameEnded = true;
                    newState.winner = "Player 1";
                    newState.loser = "Player 2";
                }
            }
            
            return newState;
        });

        // Add chat message when letter is added
        const letterNames = ['K', 'E', 'N'];
        const letterMessage: ChatMessage = {
            id: `letter-${Date.now()}`,
            username: "GAME",
            message: `Player ${playerNumber} got the letter "${letterNames[letterIndex]}"!`,
            timestamp: new Date(),
        };
        setChatMessages(prev => [...prev, letterMessage]);
    };

    // Reset the game state (for new matches or resets)
    const resetGame = () => {
        setGameState({
            player1Letters: [false, false, false],
            player2Letters: [false, false, false],
            isGameEnded: false,
            winner: null,
            loser: null,
        });
    };

    // Component to render KEN letters for a player
    const LetterDisplay = ({ 
        letters, 
        playerNumber, 
        isCurrentPlayer = false 
    }: { 
        letters: boolean[], 
        playerNumber: 1 | 2, 
        isCurrentPlayer?: boolean 
    }) => {
        const letterNames = ['K', 'E', 'N'];
        
        return (
            <View className="bg-black/30 rounded-lg p-2">
                <View className="flex-row justify-center gap-1 mb-1">
                    {letterNames.map((letter, index) => {
                        const clickKey = `${playerNumber}-${index}`;
                        const isRecentlyClicked = recentlyClicked[clickKey];
                        const isClickable = isCurrentPlayer && !letters[index] && !gameState.isGameEnded;
                        const isFilled = letters[index];
                        
                        // Determine colors based on state
                        let bgColor, borderColor, textColor;
                        
                        if (isRecentlyClicked) {
                            // Flash effect when just clicked
                            bgColor = 'bg-yellow-400';
                            borderColor = 'border-yellow-300';
                            textColor = 'text-black';
                        } else if (isFilled) {
                            // Filled state (failed trick)
                            bgColor = 'bg-red-500';
                            borderColor = 'border-red-400';
                            textColor = 'text-white';
                        } else if (isClickable) {
                            // Clickable state (can be tapped)
                            bgColor = 'bg-blue-600';
                            borderColor = 'border-blue-400';
                            textColor = 'text-white';
                        } else {
                            // Default/disabled state
                            bgColor = 'bg-gray-700';
                            borderColor = 'border-gray-500';
                            textColor = 'text-gray-300';
                        }
                        
                        return (
                            <TouchableOpacity
                                key={letter}
                                onPress={() => {
                                    if (isClickable) {
                                        addLetterToPlayer(playerNumber, index as 0 | 1 | 2);
                                    }
                                }}
                                className={`w-10 h-10 rounded-md border-2 items-center justify-center ${bgColor} ${borderColor} shadow-md`}
                                disabled={!isClickable}
                                activeOpacity={0.7}
                            >
                                <Text className={`text-lg font-bold ${textColor}`}>
                                    {letter}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
                {isCurrentPlayer && !gameState.isGameEnded && (
                    <Text className="text-xs text-white text-center opacity-75">
                        Blue = Tap when trick fails
                    </Text>
                )}
            </View>
        );
    };

    // Match End Screen Component
    const MatchEndScreen = () => {
        if (!gameState.isGameEnded || !gameState.winner || !gameState.loser) return null;
        
        return (
            <View className="absolute inset-0 bg-black/80 items-center justify-center z-50">
                <View className="bg-white rounded-2xl p-8 mx-4 items-center min-w-80">
                    {/* Winner Section */}
                    <View className="items-center mb-6">
                        <Text className="text-6xl mb-2">🏆</Text>
                        <Text className="text-2xl font-bold text-green-600 mb-2">WINNER</Text>
                        <Text className="text-xl font-semibold text-gray-800">{gameState.winner}</Text>
                    </View>
                    
                    {/* VS Divider */}
                    <Text className="text-lg text-gray-500 mb-4">VS</Text>
                    
                    {/* Loser Section */}
                    <View className="items-center mb-8">
                        <Text className="text-2xl font-bold text-red-600 mb-2">DEFEATED</Text>
                        <Text className="text-xl font-semibold text-gray-800">{gameState.loser}</Text>
                        <Text className="text-sm text-gray-600 mt-1">Got all K-E-N letters</Text>
                    </View>
                    
                    {/* Action Buttons */}
                    <View className="w-full gap-3">
                        <Button
                            label="New Game"
                            color="green"
                            onPress={() => {
                                resetGame();
                                // Add a chat message about the new game
                                const newGameMessage: ChatMessage = {
                                    id: `new-game-${Date.now()}`,
                                    username: "GAME",
                                    message: "🎮 New game started! Letters reset.",
                                    timestamp: new Date(),
                                };
                                setChatMessages(prev => [...prev, newGameMessage]);
                            }}
                        />
                        <Button
                            label="End Match"
                            color="red"
                            onPress={handleEndMatch}
                        />
                        <Button
                            label="Back to Lobby"
                            color="gray"
                            onPress={() => router.replace("/matches-screen")}
                        />
                    </View>
                </View>
            </View>
        );
=======
>>>>>>> 74f3841a (Fixed #29,#30,#31)
    };

    // Handle case where match doesn't exist
    if (!match) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-xl font-bold mb-2">Match Not Found</Text>
                <Text className="text-gray-600 mb-4 text-center px-4">
                    This match may have ended or been removed.
                </Text>
                <Button
                    label="Back to Matches"
                    color="indigo"
                    onPress={() => router.replace("/matches-screen")}
                />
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
                                {/* Opponent's KEN letters (Player 2) */}
                                <View className="absolute top-2 right-2 z-10">
                                    <LetterDisplay 
                                        letters={gameState.player2Letters} 
                                        playerNumber={2}
                                        isCurrentPlayer={false}
                                    />
                                </View>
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
                                {/* Current player's KEN letters (Player 1) */}
                                <View className="absolute top-2 right-2 z-10">
                                    <LetterDisplay 
                                        letters={gameState.player1Letters} 
                                        playerNumber={1}
                                        isCurrentPlayer={true}
                                    />
                                </View>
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
                                {/* Player 1's KEN letters */}
                                <View className="absolute top-2 right-2 z-10">
                                    <LetterDisplay 
                                        letters={gameState.player1Letters} 
                                        playerNumber={1}
                                        isCurrentPlayer={false}
                                    />
                                </View>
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
                                {/* Player 2's KEN letters */}
                                <View className="absolute top-2 right-2 z-10">
                                    <LetterDisplay 
                                        letters={gameState.player2Letters} 
                                        playerNumber={2}
                                        isCurrentPlayer={false}
                                    />
                                </View>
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
                        <ScrollView 
                            ref={chatScrollViewRef}
                            className="flex-1 bg-gray-900 rounded-lg p-2"
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                            onScroll={handleScroll}
                            scrollEventThrottle={16}
                            maintainVisibleContentPosition={{
                                minIndexForVisible: 0,
                                autoscrollToTopThreshold: 10
                            }}
                        >
                            {chatMessages.map((msg) => (
                                <View key={msg.id} className="mb-3 px-1">
                                    <Text className="text-white leading-5">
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
                        
                        {/* Scroll to bottom button (appears when user scrolls up) */}
                        {showScrollToBottom && (
                            <TouchableOpacity 
                                onPress={scrollToBottom}
                                className="absolute bottom-2 right-2 bg-indigo-500 w-8 h-8 rounded-full items-center justify-center shadow-lg"
                            >
                                <Text className="text-white font-bold text-lg">↓</Text>
                            </TouchableOpacity>
                        )}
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
                            label={isSpectator ? "Leave" : gameState.isGameEnded ? "Match Ended" : "End Match"}
                            color={gameState.isGameEnded ? "gray" : "red"}
                            onPress={gameState.isGameEnded ? undefined : handleEndMatch}
                            className={gameState.isGameEnded ? "opacity-50" : ""}
                        />
                    </View>
                    {/* Game Status Indicator */}
                    {!gameState.isGameEnded && (
                        <View className="px-4 py-3 bg-indigo-600 rounded-xl">
                            <Text className="text-white font-semibold text-center">
                                Playing KEN
                            </Text>
                        </View>
                    )}
                </View>
            </KeyboardAvoidingView>
            
            {/* Match End Screen Overlay */}
            <MatchEndScreen />
        </SafeAreaView>
    );
}