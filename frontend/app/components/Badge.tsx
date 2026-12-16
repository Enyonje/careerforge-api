// components/Badge.tsx
import React from "react";

interface BadgeProps {
    title: string;
    description: string;
    unlocked: boolean;
}

export default function Badge({ title, description, unlocked }: BadgeProps) {
    return (
        <div className={`p-4 border rounded-lg shadow-sm ${unlocked ? "bg-yellow-100" : "bg-gray-100"}`}>
            <h4 className="font-bold">{title}</h4>
            <p className="text-sm text-gray-600">{description}</p>
            <p className="mt-2 text-sm">{unlocked ? "🏆 Unlocked!" : "🔒 Locked"}</p>
        </div>
    );
}
