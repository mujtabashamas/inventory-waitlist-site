"use client";
import { useState } from "react";
import logo from "@/assets/logo.webp";
import Image from "next/image";

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // 'loading', 'success', 'error'
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Successfully joined the waitlist!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#1E3A5F] via-[#2C4A7A] to-[#008C8C] overflow-hidden">
      <div className="max-w-6xl w-full text-center space-y-8">
        {/* Logo + Coming Soon */}
        <div className="flex items-center justify-center gap-4 h-28">
          <div className="h-20 w-20 bg-[#F7C948] rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-xl border-4">
            <Image
              loading="lazy"
              width={48}
              height={48}
              decoding="async"
              className="h-12 w-12 object-contain"
              src="/logo.webp"
              alt="INVENTORY Logo"
            />
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-lg mb-4 tracking-tight">
            INVENTORY
          </h1>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-16 border border-[#E6E6E6] mx-auto max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E3A5F] mb-6 leading-tight tracking-tight uppercase">
            Simple Indirect Inventory Management Software
          </h2>

          <p className="text-lg md:text-xl text-[#333333] md:mx-32 mb-10 leading-relaxed">
            Streamline your inventory operations with intelligent tracking,
            optimization, and control.
          </p>

          {/* Feature Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-[#F7F9FC] p-6 rounded-2xl shadow-md border border-[#E6E6E6]">
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">
                🎮 Simple User Interface
              </h3>
              <p className="text-[#333333]">
                A game-style user interface motivates technicians to log parts
                usage, improving accuracy and driving higher user adoption.
              </p>
            </div>
            <div className="bg-[#F7F9FC] p-6 rounded-2xl shadow-md border border-[#E6E6E6]">
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">
                🤖 AI-Powered Optimization
              </h3>
              <p className="text-[#333333]">
                Built-in AI cleans messy part data and delivers actionable
                recommendations, helping reduce costs and improve supplier
                leverage.
              </p>
            </div>
            <div className="bg-[#F7F9FC] p-6 rounded-2xl shadow-md border border-[#E6E6E6]">
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">
                ☁️ Simple & Reliable Deployment
              </h3>
              <p className="text-[#333333]">
                Cloud-based and mobile-first with offline capability, INVENTORY
                delivers fast setup and reliable access without IT complexity.
              </p>
            </div>
          </div>

          {/* Waitlist Form */}
          <form onSubmit={handleSubmit} className="space-y-5 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={status === "loading"}
              className="w-full px-6 py-4 border-2 border-[#1E3A5F] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#008C8C]/40 focus:border-[#008C8C] text-[#333333] placeholder-[#7A7A7A] text-lg disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-[#F7C948] hover:bg-yellow-500 text-[#333333] font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-lg hover:shadow-2xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {status === "loading" && (
                <div className="w-5 h-5 border-2 border-[#333333] border-t-transparent rounded-full animate-spin"></div>
              )}
              {status === "loading" ? "Joining..." : "Join the Waitlist"}
            </button>
          </form>

          {/* Status Messages */}
          {message && (
            <div
              className={`mt-6 p-4 rounded-xl text-lg font-semibold shadow-md max-w-lg mx-auto ${
                status === "success"
                  ? "bg-[#E0F7F7] text-[#004D4D]"
                  : status === "error"
                  ? "bg-[#FDEDEE] text-[#8C1C1C]"
                  : "bg-[#FFF6DA] text-[#7A6000]"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
