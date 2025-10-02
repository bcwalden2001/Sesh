// matches-screen/_layout.tsx
import { Stack } from "expo-router";
import { MatchesProvider } from "./context/MatchesContext";

export default function Layout() {
    return (
        <MatchesProvider>
            <Stack screenOptions={{ headerShown: false }} />
        </MatchesProvider>
    );
}
