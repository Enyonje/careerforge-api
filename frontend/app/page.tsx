"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 min-h-screen flex flex-col text-white font-sans">
      {/* Header */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/20 backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-wide">CareerForge</h1>
        <div className="space-x-6 text-sm font-medium">
          <Link href="/login" className="hover:text-yellow-300 transition">
            Login
          </Link>
          <Link
            href="/register"
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Forge Your Career Path with Confidence
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10">
          Discover tailored opportunities, skill insights, and real‑time
          guidance to accelerate your professional journey. Join thousands of
          users building their future with CareerForge.
        </p>
        <Link href="/register">
          <button className="bg-yellow-400 text-black font-bold uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg hover:bg-yellow-300 transition">
            Get Started Free
          </button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="bg-black/30 backdrop-blur-md py-16 px-8 grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Verified Jobs",
            detail: "Access opportunities from trusted employers only.",
          },
          {
            title: "Skill Gap Analysis",
            detail: "Identify and close gaps with personalized insights.",
          },
          {
            title: "Career Path Guidance",
            detail: "Visualize your journey and plan ahead with clarity.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="bg-white/10 rounded-2xl p-6 text-left shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-200 text-sm">{feature.detail}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-300 py-6 bg-black/20">
        © {new Date().getFullYear()} CareerForge — All rights reserved.
      </footer>
    </div>
  );
}
