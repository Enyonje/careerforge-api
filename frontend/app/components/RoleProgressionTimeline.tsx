// components/RoleProgressionTimeline.tsx
"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

interface Role {
    id: string;
    name: string;
    eligible: boolean;
}

export default function RoleProgressionTimeline() {
    // Fetch user profile to get currentRoleId
    const { data: profile, isLoading: loadingProfile } = useQuery({
        queryKey: ["profile"],
        queryFn: () => api.post("/auth/profile").then(res => res.data),
    });

    // Fetch career path
    const { data: careerPath, isLoading: loadingPath } = useQuery({
        queryKey: ["careerPath"],
        queryFn: () => api.get("/v1/career-path").then(res => res.data),
    });

    if (loadingProfile || loadingPath) return <p>Loading career progression...</p>;
    if (!profile || !careerPath) return <p className="text-red-500">Failed to load data.</p>;

    const currentRoleId = profile.currentRoleId; // assume backend returns this
    const roles: Role[] = careerPath.roles || [];

    return (
        <div className="flex items-center justify-between w-full mt-6">
            {roles.map((role: Role, index: number) => {
                const isCurrent = role.id === currentRoleId;
                const isEligible = role.eligible;

                return (
                    <div key={role.id} className="flex flex-col items-center flex-1">
                        {/* Circle */}
                        <div
                            className={`w-10 h-10 flex items-center justify-center rounded-full border-2 
                ${isCurrent ? "bg-blue-600 text-white border-blue-600" :
                                    isEligible ? "bg-green-500 text-white border-green-500" :
                                        "bg-gray-300 text-gray-700 border-gray-400"}
              `}
                        >
                            {index + 1}
                        </div>
                        {/* Label */}
                        <p className="mt-2 text-sm font-medium">{role.name}</p>
                        {/* Connector */}
                        {index < roles.length - 1 && (
                            <div className="w-full h-0.5 bg-gray-400 mt-2"></div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
