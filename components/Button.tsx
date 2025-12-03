// components/Button.tsx
import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

type ColorTypes = "indigo" | "green" | "red" | "gray" | "white";

interface ButtonProps extends Omit<TouchableOpacityProps, "children"> {
    label?: string;
    color?: ColorTypes;
    className?: string; // forwarded to NativeWind
    children?: React.ReactNode;
}

export default function Button({
                                   label,
                                   color = "indigo",
                                   className = "",
                                   children,
                                   ...rest
                               }: ButtonProps) {
    const bg =
        color === "green"
            ? "bg-green-500"
            : color === "red"
                ? "bg-red-500"
                : color === "gray"
                    ? "bg-gray-200"
                    : color === "white"
                        ? "bg-white"
                        : "bg-indigo-500";

    const textColor =
        color === "gray" || color === "white" ? "text-gray-800" : "text-white";

    return (
        <TouchableOpacity
            {...rest}
            className={`${bg} px-6 py-3 rounded-xl active:opacity-80 ${className}`}
        >
            {label ? (
                <Text className={`${textColor} font-semibold text-center`}>{label}</Text>
            ) : (
                children
            )}
        </TouchableOpacity>
    );
}
