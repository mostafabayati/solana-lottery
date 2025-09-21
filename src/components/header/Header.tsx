"use client";
import { motion } from "motion/react";
import { WalletMultiButton, LanguageSelector } from "@/components";

export default function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md
      bg-transparent text-white py-6 px-4 md:px-12"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
    >
      <div
        className="max-w-7xl mx-auto flex flex-col md:flex-row
        items-center justify-between gap-6"
      >
        {/* Branding */}
        <div className="flex flex-col md:items-start">
          <h1
            className="text-3xl md:text-4xl font-extrabold
              bg-clip-text text-transparent bg-gradient-to-r from-green-400
              to-green-500 group-hover:from-green-500
              group-hover:to-green-700 transition"
          >
            Solana <span className="font-light">Lottery</span>
          </h1>
          <p className="text-sm text-center text-green-300 animate-pulse">
            Play, Win, and Grow
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 relative">
          {/* Language Selector */}
          <LanguageSelector />

          {/* Wallet Button */}
          <WalletMultiButton />
        </div>
      </div>
    </motion.header>
  );
}
