// matches-screen/components/HostButton.tsx
// Reusable button component used throughout the matches screens
// Provides consistent styling and behavior for buttons with different states

import React from "react";
import { TouchableOpacity, Text, View } from "react-native";

// TypeScript interface defining the props this component accepts
interface HostButtonProps {
    label: string;                      // Text displayed on the button
    selected?: boolean;                 // Whether button is in selected/active state
    onPress: () => void;               // Function called when button is pressed
    icon?: React.ReactNode;            // Optional icon to display next to text
    extraClass?: string;               // Optional CSS classes for custom styling
}

export default function HostButton({
    label,
    selected = false,                  // Default to unselected state
    onPress,
    icon,
    extraClass,
}: HostButtonProps) {
    
    // Determine background color based on props
    // Priority: extraClass > selected state > default white
    const bgColor = extraClass
        ? extraClass                   // Use custom color if provided (e.g., "bg-red-500")
        : selected
            ? "bg-indigo-500"         // Selected buttons get indigo background
            : "bg-white";             // Default white background

    // Determine text color to ensure readability
    // White text for colored backgrounds, dark text for white background
    const textColor = selected || extraClass ? "text-white" : "text-gray-800";

    // Add border for unselected buttons to define boundaries
    // Selected/colored buttons don't need borders as they stand out
    const border = selected || extraClass ? "" : "border border-gray-400";

    return (
        <TouchableOpacity
            onPress={onPress}
            className={`${bgColor} ${border} rounded-lg p-3 flex-row items-center justify-center`}
        >
            {/* Button text */}
            <Text className={`${textColor} text-center font-semibold`}>{label}</Text>
            
            {/* Optional icon displayed to the right of text */}
            {icon && <View className="ml-2">{icon}</View>}
        </TouchableOpacity>
    );
}
