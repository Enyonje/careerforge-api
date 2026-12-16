"use client";
import { Bar } from "react-chartjs-2";

export default function SkillGapChart({ gaps }: { gaps: any[] }) {
    const data = {
        labels: gaps.map(g => g.skill),
        datasets: [
            {
                label: "Gap Level",
                data: gaps.map(g => g.level),
                backgroundColor: "rgba(59,130,246,0.7)",
            },
        ],
    };
    return <Bar data={data} />;
}
