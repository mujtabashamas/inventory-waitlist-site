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
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-[#1E3A5F] via-[#2C4A7A] to-[#008C8C]">
      <div className="max-w-6xl w-full text-center space-y-6 sm:space-y-8">
        {/* Logo + Coming Soon */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-0">
          <div className="h-16 w-16 sm:h-20 sm:w-20 bg-[#F7C948] rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-xl border-4">
            <Image
              loading="lazy"
              width={48}
              height={48}
              decoding="async"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              src="/logo.webp"
              alt="INVENTORY Logo"
            />
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold text-white drop-shadow-lg tracking-tight">
            INVENTORY
          </h1>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-16 border border-[#E6E6E6] mx-auto max-w-7xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1E3A5F] mb-4 sm:mb-6 leading-tight tracking-tight uppercase px-2 sm:px-0">
            Simple Indirect Inventory Management Software
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-[#333333] mb-8 sm:mb-10 leading-relaxed px-2 sm:px-4 md:mx-32">
            Streamline your inventory operations with intelligent tracking,
            optimization, and control.
          </p>

          {/* Feature Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 px-2 sm:px-0">
            <div className="bg-[#F7F9FC] p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-md border border-[#E6E6E6]">
              <h3 className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-2 sm:mb-3">
                🎮 Simple User Interface
              </h3>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                A game-style user interface motivates technicians to log parts
                usage, improving accuracy and driving higher user adoption.
              </p>
            </div>
            <div className="bg-[#F7F9FC] p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-md border border-[#E6E6E6]">
              <h3 className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-2 sm:mb-3">
                🤖 AI-Powered Optimization
              </h3>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                Built-in AI cleans messy part data and delivers actionable
                recommendations, helping reduce costs and improve supplier
                leverage.
              </p>
            </div>
            <div className="bg-[#F7F9FC] p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-md border border-[#E6E6E6] sm:col-span-2 lg:col-span-1">
              <h3 className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-2 sm:mb-3">
                ☁️ Simple & Reliable Deployment
              </h3>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                Cloud-based and mobile-first with offline capability, INVENTORY
                delivers fast setup and reliable access without IT complexity.
              </p>
            </div>
          </div>

          {/* Waitlist Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 max-w-lg mx-auto px-4 sm:px-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={status === "loading"}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 border-[#1E3A5F] rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-[#008C8C]/40 focus:border-[#008C8C] text-[#333333] placeholder-[#7A7A7A] text-base sm:text-lg disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-[#F7C948] hover:bg-yellow-500 text-[#333333] font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg sm:rounded-xl transition-all duration-300 text-base sm:text-lg shadow-lg hover:shadow-2xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {status === "loading" && (
                <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-[#333333] border-t-transparent rounded-full animate-spin"></div>
              )}
              {status === "loading" ? "Joining..." : "Join the Waitlist"}
            </button>
          </form>

          {/* Status Messages */}
          {message && (
            <div
              className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-lg sm:rounded-xl text-base sm:text-lg font-semibold shadow-md max-w-lg mx-auto ${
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
