// components/SkillGapChart.tsx
"use client";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface SkillGapChartProps {
    gaps: { skill: string; level: number }[];
}

export default function SkillGapChart({ gaps }: SkillGapChartProps) {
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

    const options = {
        responsive: true,
        plugins: { legend: { position: "top" as const } },
    };

    return <Bar data={data} options={options} />;
}
