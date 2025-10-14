// matches-screen/_layout.tsx
// This is the main layout component that wraps all screens in the matches-screen folder
// It provides navigation structure and global state management for the entire matches section

import { Stack } from "expo-router";
import { MatchesProvider } from "./context/MatchesContext";

export default function MatchesLayout() {
    return (
        // MatchesProvider wraps all screens to provide shared state for matches data
        // This allows all screens to access and modify the same matches list
        <MatchesProvider>
            <Stack
                // Default options applied to all screens in this stack
                screenOptions={{
                    headerShown: true,                    // Show navigation header by default
                    headerBackTitle: "Back",              // Text for back button
                    headerTintColor: "#4F46E5",           // Indigo color for back button and header text
                    headerStyle: {
                        backgroundColor: "#F3F4F6",       // Light gray background for header
                    },
                    headerTitleStyle: {
                        fontWeight: "bold",               // Make header titles bold
                    },
                }}
            >
                {/* Main matches screen - shows list of active matches */}
                <Stack.Screen
                    name="index"
                    options={{
                        title: "Active Matches",
                        headerShown: false,               // No header on main screen for cleaner look
                    }}
                />
                
                {/* Host match screen - form to create a new match */}
                <Stack.Screen
                    name="host"
                    options={{
                        title: "Host Match",
                        presentation: "card",             // Slides up from bottom like a card
                    }}
                />
                
                {/* Confirm join screen - shows match details before joining */}
                <Stack.Screen
                    name="confirm/[id]"                  // [id] makes this a dynamic route
                    options={{
                        title: "Confirm Join",
                        presentation: "card",             // Card presentation for modal feel
                    }}
                />
                
                {/* Join match screen - alternative join flow */}
                <Stack.Screen
                    name="join/[id]"                     // [id] is the match ID parameter
                    options={{
                        title: "Join Match",
                        presentation: "card",
                    }}
                />
                
                {/* Live match screen - actual match gameplay with video feeds */}
                <Stack.Screen
                    name="live/[id]"                     // [id] is the match ID parameter
                    options={{
                        title: "Live Match",
                        headerShown: false,               // No header for immersive experience
                        presentation: "fullScreenModal",  // Takes up entire screen
                        gestureEnabled: false,            // Prevent accidental swipe to close
                    }}
                />
            </Stack>
        </MatchesProvider>
    );
}
