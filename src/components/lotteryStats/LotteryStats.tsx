"use client";

export default function LotteryStats() {
  return (
    <div className="flex flex-col md:flex-row gap-6 mb-8">
      {/* Left Section - Lottery Stats */}
      <div className="w-full md:w-1/2">
        <section className="bg-gradient px-6 py-[42px] rounded-md my-shadow">
          <h2 className="text-2xl text-green-400 font-bold mb-6">
            Lottery Stats
          </h2>

          <div className="space-y-5">
            <div className="pb-4 border-b border-slate-500">
              <p className="text-slate-400 text-sm">Net Pool</p>
              <p className="text-md font-semibold mt-1 text-green-400">
                2.3 SOL
              </p>
            </div>
            <div className="pb-4 border-b border-slate-500">
              <p className="text-slate-400 text-sm">Total Tickets</p>
              <p className="text-md font-semibold mt-1 text-green-400">23</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Last Draw</p>
              <p className="text-md font-semibold mt-1 text-green-400">
                Apr 15, 2025, 8:32 PM
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Right Section - Your Stats */}
      <div className="w-full md:w-1/2">
        <section className="bg-gradient p-6 rounded-md my-shadow">
          <h2 className="text-2xl text-green-400 font-bold mb-4 text-left">
            Your Stats
          </h2>

          {/* Tickets Purchased Section */}
          <div
            className="flex justify-between items-center pb-4
          mb-4 border-b border-slate-500"
          >
            <p className="text-slate-400">Tickets Purchased:</p>
            <p className="text-xl font-semibold text-green-400">0</p>
          </div>

          {/* Referral Stats Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-300 mb-3">
              Referral Stats
            </h3>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Level 1 Referrals:</span>
              <span className="font-semibold text-green-400">0</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Level 2 Referrals:</span>
              <span className="font-semibold text-green-400">0</span>
            </div>

            <div
              className="flex justify-between items-center
              pt-4 mt-4 border-t border-slate-500"
            >
              <span className="text-slate-400">
                Level 1 Earnings Paid To Your Wallet:
              </span>
              <span className="font-semibold text-green-400">0.00 SOL</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">
                Level 2 Earnings Paid To Your Wallet:
              </span>
              <span className="font-semibold text-green-400">0.00 SOL</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
