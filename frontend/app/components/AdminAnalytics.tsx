"use client";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";
import { Bar } from "react-chartjs-2";

export default function AdminAnalytics() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["analytics"],
        queryFn: () => api.get("/admin/analytics").then(res => res.data),
    });

    if (isLoading) return <p>Loading analytics...</p>;
    if (error) return <p className="text-red-500">Failed to load analytics.</p>;

    const jobData = {
        labels: data.jobTrends.map((j: any) => j.month),
        datasets: [
            {
                label: "Job Postings",
                data: data.jobTrends.map((j: any) => j.count),
                backgroundColor: "rgba(54, 162, 235, 0.6)",
            },
        ],
    };

    const readinessData = {
        labels: ["0-25%", "26-50%", "51-75%", "76-100%"],
        datasets: [
            {
                label: "User Readiness Distribution",
                data: data.readinessBuckets,
                backgroundColor: "rgba(75, 192, 192, 0.6)",
            },
        ],
    };

    return (
        <div className="p-6 border rounded bg-white shadow-sm space-y-8">
            <h3 className="text-xl font-bold mb-4">Platform Analytics</h3>

            <div>
                <h4 className="font-semibold mb-2">Job Postings Trend</h4>
                <Bar data={jobData} />
            </div>

            <div>
                <h4 className="font-semibold mb-2">Readiness Distribution</h4>
                <Bar data={readinessData} />
            </div>
        </div>
    );
}
