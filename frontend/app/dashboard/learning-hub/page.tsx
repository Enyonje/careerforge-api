// app/dashboard/learning-hub/page.tsx
"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import api from "../../lib/api";
import Navbar from "../../components/Navbar";

interface SkillItem {
    roleName: string;
    skill: string;
    url: string;
}

interface Course {
    id: string;
    title: string;
    provider: string;
    url: string;       // affiliate tracking link
    commission: number;
    skill: string;     // linked skill
}

export default function LearningHub() {
    const queryClient = useQueryClient();

    // Fetch career path with resources + readiness
    const { data: careerPath, isLoading, error } = useQuery({
        queryKey: ["careerPath"],
        queryFn: () => api.get("/career-path").then(res => res.data),
    });

    // Fetch saved progress from profile
    const { data: profile } = useQuery({
        queryKey: ["profile"],
        queryFn: () => api.post("/auth/profile").then(res => res.data),
    });

    // Fetch affiliate courses
    const { data: courses } = useQuery({
        queryKey: ["courses"],
        queryFn: () => api.get("/courses").then(res => res.data),
    });

    const [completedSkills, setCompletedSkills] = useState<string[]>([]);

    // Initialize completed skills from backend
    useEffect(() => {
        if (profile?.completedSkills) {
            setCompletedSkills(profile.completedSkills);
        }
    }, [profile]);

    // Mutation to save progress and trigger recalculation
    const saveProgress = useMutation({
        mutationFn: (skills: string[]) =>
            api.post("/auth/profile", { completedSkills: skills }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["profile"] });
            queryClient.invalidateQueries({ queryKey: ["careerPath"] });
        },
    });

    if (isLoading) return <p>Loading learning hub...</p>;
    if (error || !careerPath) return <p className="text-red-500">Failed to load learning hub.</p>;

    // Flatten all missing skills + resources across roles
    const skills: SkillItem[] = careerPath.roles.flatMap((role: any) =>
        (role.resources || []).map((res: any) => ({
            roleName: role.name,
            skill: res.skill,
            url: res.url,
        }))
    );

    const toggleSkill = (skill: string) => {
        const updated = completedSkills.includes(skill)
            ? completedSkills.filter(s => s !== skill)
            : [...completedSkills, skill];
        setCompletedSkills(updated);
        saveProgress.mutate(updated);
    };

    const progress = skills.length
        ? Math.round((completedSkills.length / skills.length) * 100)
        : 0;

    return (
        <div>
            <Navbar />
            <div className="p-6">
                <h2 className="text-2xl font-bold mb-6">Learning Hub</h2>

                {/* Progress Bar */}
                <div className="mb-6">
                    <p className="mb-2 text-sm text-gray-700">Overall Progress: {progress}%</p>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                            className="h-3 rounded-full bg-blue-600"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                {/* Skills List */}
                {skills.length ? (
                    <ul className="space-y-4">
                        {skills.map((item, index) => {
                            const relatedCourse = courses?.courses?.find(
                                (c: Course) => c.skill === item.skill
                            );
                            return (
                                <li
                                    key={index}
                                    className="p-4 border rounded bg-gray-50 flex items-center justify-between"
                                >
                                    <div>
                                        <p className="font-medium">{item.skill}</p>
                                        <p className="text-sm text-gray-600">Required for: {item.roleName}</p>
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:underline text-sm"
                                        >
                                            Learn {item.skill}
                                        </a>
                                        {relatedCourse && (
                                            <div className="mt-2">
                                                <a
                                                    href={relatedCourse.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-green-600 hover:underline text-sm"
                                                >
                                                    Recommended Course: {relatedCourse.title} ({relatedCourse.provider})
                                                </a>
                                                <p className="text-xs text-gray-500">
                                                    Earn commission: {relatedCourse.commission}%
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={completedSkills.includes(item.skill)}
                                        onChange={() => toggleSkill(item.skill)}
                                        className="w-5 h-5 accent-blue-600"
                                    />
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className="text-gray-500">No learning resources available 🎉</p>
                )}

                {/* Role Readiness Section */}
                <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Role Readiness</h3>
                    <ul className="space-y-3">
                        {careerPath.roles.map((role: any) => (
                            <li key={role.id} className="p-4 border rounded bg-white">
                                <p className="font-medium">{role.name}</p>
                                <p className="text-sm text-gray-600">
                                    Readiness: {role.readiness}% {role.eligible ? "✅ Eligible" : "❌ Not Eligible"}
                                </p>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                    <div
                                        className={`h-2 rounded-full ${role.readiness >= 70 ? "bg-green-500" : "bg-blue-500"
                                            }`}
                                        style={{ width: `${role.readiness}%` }}
                                    ></div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
