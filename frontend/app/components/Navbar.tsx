// components/Navbar.tsx
"use client";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white">
            <h1 className="text-xl font-bold">CareerForge</h1>
            <div className="space-x-4">
                <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>
                <Link href="/dashboard/skill-gap" className="hover:text-blue-400">Skill Gap</Link>
                <Link href="/dashboard/recommendations" className="hover:text-blue-400">Recommendations</Link>
                <Link href="/auth/login" className="hover:text-blue-400">Login</Link>
            </div>
        </nav>
    );
}
