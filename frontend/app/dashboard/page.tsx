"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import CareerJourneyView from "../components/CareerJourneyView";
import LearningHub from "@/app/dashboard/learning-hub/page";
import StreakTracker from "../components/StreakTracker";
import Badge from "../components/Badge";
import Milestone from "../components/Milestone";
import VerifiedJobs from "../components/VerifiedJobs";
import EmployerDashboard from "../employer/dashboard/page";
import ApplicantList from "../components/ApplicantList";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

// Admin components
import AdminJobVerification from "../components/AdminJobVerification";
import AdminEmployerManagement from "../components/AdminEmployerManagement";
import AdminAnalytics from "../components/AdminAnalytics";

export default function Dashboard() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const activeTab = searchParams.get("tab") || "journey";

    // Fetch profile to determine role
    const { data: profile, isLoading } = useQuery({
        queryKey: ["profile"],
        queryFn: () =>
            api
                .post("/auth/profile", {}, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                })
                .then((res) => res.data),
    });

    if (isLoading) return <p>Loading...</p>;
    if (!profile) {
        router.push("/login");
        return null;
    }

    const userRole = profile.role || "learner"; // "learner", "employer", "admin"

    const badges = [
        { title: "First Skill Learned", description: "Complete your first skill", unlocked: true },
        { title: "Consistency Champ", description: "Maintain a 7-day streak", unlocked: false },
        { title: "Role Ready", description: "Reach 80% readiness for a role", unlocked: false },
    ];

    // Tabs filtered by role
    const learnerTabs = [
        { id: "journey", label: "Career Journey" },
        { id: "learning", label: "Learning Hub" },
        { id: "gamification", label: "Gamification" },
        { id: "jobs", label: "Verified Jobs" },
    ];

    const employerTabs = [
        { id: "employer", label: "Employer Dashboard" },
        { id: "applicants", label: "Applicants" },
    ];

    const adminTabs = [
        { id: "verifyJobs", label: "Verify Jobs" },
        { id: "manageEmployers", label: "Manage Employers" },
        { id: "analytics", label: "Platform Analytics" },
    ];

    const tabs =
        userRole === "admin"
            ? adminTabs
            : userRole === "employer"
                ? employerTabs
                : learnerTabs;

    const handleTabClick = (tabId: string) => {
        router.push(`/dashboard?tab=${tabId}`);
    };

    return (
        <div>
            <Navbar />
            <div className="p-6">
                <h2 className="text-3xl font-bold mb-6">
                    Unified Career Dashboard
                </h2>
                <p className="mb-4 text-gray-600">
                    Welcome, {profile.fullName}  — Role: {userRole}
                </p>

                {/* Tab Navigation */}
                <div className="flex gap-4 border-b mb-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`px-4 py-2 font-medium ${activeTab === tab.id
                                ? "border-b-2 border-blue-600 text-blue-600"
                                : "text-gray-600"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div>
                    {userRole === "learner" && (
                        <>
                            {activeTab === "journey" && <CareerJourneyView />}
                            {activeTab === "learning" && <LearningHub />}
                            {activeTab === "gamification" && (
                                <section className="space-y-6">
                                    <StreakTracker streak={3} />
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {badges.map((badge, i) => (
                                            <Badge key={i} {...badge} />
                                        ))}
                                    </div>
                                    <Milestone label="Next Role Readiness" progress={70} />
                                    <Milestone label="Overall Learning Progress" progress={45} />
                                </section>
                            )}
                            {activeTab === "jobs" && <VerifiedJobs />}
                        </>
                    )}

                    {userRole === "employer" && (
                        <>
                            {activeTab === "employer" && <EmployerDashboard />}
                            {activeTab === "applicants" && <ApplicantList jobId="1" />}
                        </>
                    )}

                    {userRole === "admin" && (
                        <>
                            {activeTab === "verifyJobs" && <AdminJobVerification />}
                            {activeTab === "manageEmployers" && <AdminEmployerManagement />}
                            {activeTab === "analytics" && <AdminAnalytics />}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
