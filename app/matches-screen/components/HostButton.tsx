// matches-screen/components/HostButton.tsx
import React from "react";
import { TouchableOpacity, Text, View } from "react-native";

interface HostButtonProps {
    label: string;
    selected?: boolean;
    onPress: () => void;
    icon?: React.ReactNode;
    extraClass?: string; // optional extra styling (e.g., bg-red-500)
}

export default function HostButton({
                                       label,
                                       selected = false,
                                       onPress,
                                       icon,
                                       extraClass,
                                   }: HostButtonProps) {
    // Determine background
    const bgColor = extraClass
        ? extraClass
        : selected
            ? "bg-indigo-500"
            : "bg-white";

    // Determine text color
    const textColor = selected || extraClass ? "text-white" : "text-gray-800";

    // Determine border
    const border = selected || extraClass ? "" : "border border-gray-400";

    return (
        <TouchableOpacity
            onPress={onPress}
            className={`${bgColor} ${border} rounded-lg p-3 flex-row items-center justify-center`}
        >
            <Text className={`${textColor} text-center font-semibold`}>{label}</Text>
            {icon && <View className="ml-2">{icon}</View>}
        </TouchableOpacity>
    );
}
