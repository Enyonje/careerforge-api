// components/Milestone.tsx
import React from "react";

interface MilestoneProps {
    label: string;
    progress: number; // percentage
}

export default function Milestone({ label, progress }: MilestoneProps) {
    return (
        <div className="p-4 border rounded bg-white shadow-sm">
            <h4 className="font-bold">{label}</h4>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                    className="h-3 rounded-full bg-green-500"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <p className="text-sm mt-1">{progress}% complete</p>
        </div>
    );
}
