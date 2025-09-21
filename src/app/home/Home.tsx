"use client";
import { motion } from "motion/react";
import { WinnersHistory } from "@/components";

export default function HomeComponent() {
  return (
    <main className="min-h-screen p-8 pt-[190px] md:pt-28">
      <motion.div
        className="max-w-6xl mx-auto space-y-8"
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
      >
        {/* Header Section */}
        <section className="text-center space-y-4">
          <h1
            className="text-3xl md:text-5xl font-bold bg-gradient-to-r
            from-green-400 to-green-600 bg-clip-text text-transparent pb-4 mb-4 "
          >
            Welcome to Solana Lottery
          </h1>
          <h2 className="text-xl text-green-300 italic font-semibold animate-pulse">
            Your Chance to Win Big
          </h2>
        </section>

        {/* Main Content Container */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          {/* How It Works - Left Side */}
          <section className="bg-gradient rounded-xl p-6 flex-1 my-shadow">
            <h3 className="text-2xl font-bold text-green-400 text-center mb-4">
              How It Works
            </h3>
            <p className="text-gray-300 font-semibold leading-relaxed text-[18px]">
              Buy tickets for only 0.10 SQL each and join our decentralized
              Solana lottery for a chance to win big! Invite friends to earn
              <strong className="text-green-500 mx-1">
                5% of their ticket purchases
              </strong>
              as a Level 1 bonus, instantly paid to your wallet, and
              <strong className="text-green-500 mx-1">
                2% from their referrals
              </strong>
              <span className="block">
                as a Level 2 bonus, also sent directly to you.
              </span>
              <span className="block">Start now and boost your rewards!</span>
            </p>
          </section>

          {/* Winners History - Right Side */}
          <section className="bg-gradient rounded-xl p-6 flex-1 min-w-0 my-shadow">
            <h3 className="text-xl text-center font-bold text-white mb-6">
              <WinnersHistory className="bg-gradient px-4 py-9 rounded-md" />
            </h3>
          </section>
        </div>
      </motion.div>
    </main>
  );
}
