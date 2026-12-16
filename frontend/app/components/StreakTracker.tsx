// components/StreakTracker.tsx
import React from "react";

interface StreakTrackerProps {
    streak: number; // consecutive days of learning
}

export default function StreakTracker({ streak }: StreakTrackerProps) {
    return (
        <div className="p-4 border rounded bg-white shadow-sm">
            <h4 className="font-bold">Learning Streak</h4>
            <p className="text-lg">{streak} days 🔥</p>
            <p className="text-sm text-gray-600">Keep it going!</p>
        </div>
    );
}
