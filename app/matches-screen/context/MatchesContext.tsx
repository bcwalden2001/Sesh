// matches-screen/context/MatchesContext.tsx
// React Context for managing global state of all matches in the app
// Provides shared data and functions for creating, joining, and managing matches

import React, { createContext, useContext, useState, ReactNode } from "react";

// TypeScript interface defining the structure of a match object
export interface Match {
    id: string;                          // Unique identifier for the match
    name: string;                        // User-defined match name
    difficulty: string;                  // Skill level: Casual, Intermediate, Competitive
    privacy: "Public" | "Private";       // Whether match is open to all or requires password
    password?: string | null;            // Password for private matches (null for public)
    players: string[];                   // Array of player names or IDs currently in match
    maxPlayers: number;                  // Maximum players allowed (currently set to 2)
    spectators: string[];                // Array of spectator names or IDs watching match
}

// TypeScript interface defining what functions and data the context provides
interface MatchesContextType {
    matches: Match[];                                    // Array of all current matches
    addMatch: (match: Omit<Match, "players" | "maxPlayers" | "spectators">) => void;  // Create new match
    joinPlayer: (matchId: string, playerName: string) => boolean;  // Join as player, returns success
    joinSpectator: (matchId: string, spectatorName: string) => void;  // Join as spectator
    removeMatch: (matchId: string) => void;              // Remove ended match from list
}

// Create React Context with undefined default (will be provided by MatchesProvider)
const MatchesContext = createContext<MatchesContextType | undefined>(undefined);

// Provider component that wraps child components to give them access to matches state
export function MatchesProvider({ children }: { children: ReactNode }) {
    // State to hold all matches - starts as empty array
    const [matches, setMatches] = useState<Match[]>([]);

    // Function to create a new match and add it to the list
    const addMatch = (match: Omit<Match, "players" | "maxPlayers" | "spectators">) => {
        setMatches((prev) => [
            ...prev,                     // Keep all existing matches
            {
                ...match,                // Spread the new match data
                players: ["Host"],       // Initialize with host as first player (TODO: Replace with actual user name)
                maxPlayers: 2,           // Set maximum players to 2 for kendama matches
                spectators: [],          // Initialize with no spectators
            },
        ]);
    };

    // Function to join a match as a player
    // Returns true if successfully joined, false if match is full or doesn't exist
    const joinPlayer = (matchId: string, playerName: string) => {
        const matchIndex = matches.findIndex((m) => m.id === matchId);
        if (matchIndex === -1) return false;  // Match not found

        const match = matches[matchIndex];
        if (match.players.length >= match.maxPlayers) return false; // Match is full

        // Create updated match with new player added
        const updatedMatch = {
            ...match,
            players: [...match.players, playerName],
        };

        // Update the matches array with the modified match
        const newMatches = [...matches];
        newMatches[matchIndex] = updatedMatch;
        setMatches(newMatches);

        return true;  // Successfully joined
    };

    // Function to join a match as a spectator
    // Spectators can always join regardless of player count
    const joinSpectator = (matchId: string, spectatorName: string) => {
        const matchIndex = matches.findIndex((m) => m.id === matchId);
        if (matchIndex === -1) return;  // Match not found, exit early

        const match = matches[matchIndex];
        
        // Create updated match with new spectator added
        const updatedMatch = {
            ...match,
            spectators: [...match.spectators, spectatorName],
        };

        // Update the matches array with the modified match
        const newMatches = [...matches];
        newMatches[matchIndex] = updatedMatch;
        setMatches(newMatches);
    };

    // Function to remove a match from the list (when match ends)
    const removeMatch = (matchId: string) => {
        setMatches((prev) => prev.filter((match) => match.id !== matchId));
    };

    // Provide the state and functions to all child components
    return (
        <MatchesContext.Provider value={{ matches, addMatch, joinPlayer, joinSpectator, removeMatch }}>
            {children}
        </MatchesContext.Provider>
    );
}

// Custom hook for accessing matches context
// Throws error if used outside of MatchesProvider to catch development mistakes
export function useMatches() {
    const context = useContext(MatchesContext);
    if (!context) {
        throw new Error("useMatches must be used within MatchesProvider");
    }
    return context;
}
