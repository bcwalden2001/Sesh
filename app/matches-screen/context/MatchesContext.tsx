// matches-screen/context/MatchesContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Match {
    id: string;
    name: string;
    difficulty: string;
    privacy: "Public" | "Private";
    password?: string | null;
    players: string[];      // player names or IDs
    maxPlayers: number;     // max 2
    spectators: string[];   // optional spectator list
}

interface MatchesContextType {
    matches: Match[];
    addMatch: (match: Omit<Match, "players" | "maxPlayers" | "spectators">) => void;
    joinPlayer: (matchId: string, playerName: string) => boolean;  // returns true if player joined
    joinSpectator: (matchId: string, spectatorName: string) => void;
}

const MatchesContext = createContext<MatchesContextType | undefined>(undefined);

export function MatchesProvider({ children }: { children: ReactNode }) {
    const [matches, setMatches] = useState<Match[]>([]);

    // Add a new match
    const addMatch = (match: Omit<Match, "players" | "maxPlayers" | "spectators">) => {
        setMatches((prev) => [
            ...prev,
            {
                ...match,
                players: [],
                maxPlayers: 2,
                spectators: [],
            },
        ]);
    };

    // Join as a player (returns true if joined successfully)
    const joinPlayer = (matchId: string, playerName: string) => {
        const matchIndex = matches.findIndex((m) => m.id === matchId);
        if (matchIndex === -1) return false;

        const match = matches[matchIndex];
        if (match.players.length >= match.maxPlayers) return false; // cannot join

        const updatedMatch = {
            ...match,
            players: [...match.players, playerName],
        };

        const newMatches = [...matches];
        newMatches[matchIndex] = updatedMatch;
        setMatches(newMatches);

        return true;
    };

    // Join as spectator
    const joinSpectator = (matchId: string, spectatorName: string) => {
        const matchIndex = matches.findIndex((m) => m.id === matchId);
        if (matchIndex === -1) return;

        const match = matches[matchIndex];
        const updatedMatch = {
            ...match,
            spectators: [...match.spectators, spectatorName],
        };

        const newMatches = [...matches];
        newMatches[matchIndex] = updatedMatch;
        setMatches(newMatches);
    };

    return (
        <MatchesContext.Provider value={{ matches, addMatch, joinPlayer, joinSpectator }}>
            {children}
        </MatchesContext.Provider>
    );
}

// Hook for using matches
export function useMatches() {
    const context = useContext(MatchesContext);
    if (!context) {
        throw new Error("useMatches must be used within MatchesProvider");
    }
    return context;
}
