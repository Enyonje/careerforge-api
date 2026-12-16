// components/RoleReadinessCard.tsx
import React from "react";

interface RoleReadinessCardProps {
    role: {
        id: string;
        name: string;
        eligible: boolean;
        readiness: number; // percentage readiness (0–100)
    };
}

export default function RoleReadinessCard({ role }: RoleReadinessCardProps) {
    return (
        <div className="border rounded-lg p-4 shadow-sm bg-white">
            <h3 className="text-lg font-semibold">{role.name}</h3>
            <p className="mt-2">
                Eligibility:{" "}
                <span className={role.eligible ? "text-green-600" : "text-red-600"}>
                    {role.eligible ? "Eligible ✅" : "Not Eligible ❌"}
                </span>
            </p>
            <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                        className={`h-3 rounded-full ${role.readiness >= 70 ? "bg-green-500" : "bg-blue-500"
                            }`}
                        style={{ width: `${role.readiness}%` }}
                    ></div>
                </div>
                <p className="mt-2 text-sm text-gray-700">
                    Readiness: {role.readiness}%
                </p>
            </div>
        </div>
    );
}
