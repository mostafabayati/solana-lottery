"use client";
import { Button, Input, LotteryStats } from "@/components";

export default function AdminPanel() {
  return (
    <section className="py-8 pt-[185px] md:pt-[120px]">
      <div className="md:mx-16 px-4 space-y-8">
        <LotteryStats />

        {/* Buy Tickets Section */}
        <section className="bg-gradient mb-6 py-8 rounded-md my-shadow">
          <h2 className="text-2xl font-bold mb-2 text-center text-green-400">
            Buy Tickets
          </h2>
          <div className="mx-auto px-8 space-y-8">
            {/* Input Group */}
            <div className="space-y-6">
              {/* Number of Tickets */}
              <div>
                <label className="block text-sm mb-1 font-medium text-slate-400">
                  Number of Tickets
                </label>
                <div className="flex gap-4 w-full">
                  <Input
                    type="number"
                    className="outline-none transition-all [appearance:textfield]1
                  [&::-webkit-outer-spin-button]:appearance-none
                  [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>
              </div>

              {/* Referral Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1 font-medium text-slate-400">
                    Referral Address (Optional)
                  </label>
                  <div className="flex gap-4 w-full">
                    <Input
                      type="text"
                      placeholder="Referral Address (Optional)"
                    />
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <Button
                className="w-full h-12 bg-gradient-to-r from-green-500 to-green-700
              text-white font-medium text-md rounded-md cursor-pointer shadow-md
              hover:shadow-green-500/60 transition-all duration-300"
              >
                Buy Ticket
              </Button>
            </div>
          </div>
        </section>
        {/* Winners Section */}
        <div className="bg-gradient px-6 py-8 rounded-md mb-12 my-shadow">
          <h3 className="text-xl font-semibold mb-4 text-green-300">Winners</h3>

          <div className="space-y-6">
            {/* Winner 1 */}
            <div className="space-y-1">
              <label className="block text-sm text-slate-300">
                Winner 1 Address
              </label>
              <Input type="text" placeholder="Winner 1 Address" />
            </div>

            {/* Winner 2 */}
            <div className="space-y-1">
              <label className="block text-sm text-slate-300">
                Winner 2 Address
              </label>
              <Input type="text" placeholder="Winner 2 Address" />
            </div>

            {/* Winner 3 */}
            <div className="space-y-1">
              <label className="block text-sm text-slate-300">
                Winner 3 Address
              </label>
              <Input type="text" placeholder="Winner 3 Address" />
            </div>
          </div>

          {/* Draw Lottery Button */}
          <Button
            className="w-full h-12 mt-6 bg-gradient-to-r from-green-500 to-green-700
                text-white font-medium text-md rounded-md cursor-pointer shadow-md
              hover:shadow-green-500/60 transition-all duration-300"
          >
            Draw Lottery
          </Button>
        </div>

        {/* Withdraw Section */}
        <div className="bg-gradient px-6 py-8 rounded-md my-shadow">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm text-slate-300">
                Withdraw Amount (SOL)
              </label>
              <Input
                type="number"
                className="[appearance:textfield]
                [&::-webkit-outer-spin-button]:appearance-none
                [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm text-slate-300">
                Destination Address
              </label>
              <Input type="text" placeholder="Destination Address" />
            </div>
            <Button
              className="w-full h-12 bg-gradient-to-r from-green-500 to-green-700
                text-white font-medium text-md rounded-md cursor-pointer shadow-md
              hover:shadow-green-500/60 transition-all duration-300"
            >
              Withdraw
            </Button>
          </div>
        </div>

        {/* Price Control & Close Lottery Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* Price Control */}
          <div className="bg-gradient p-6 rounded-md my-shadow">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm text-slate-300">
                  New Ticket Price (SOL)
                </label>
                <Input
                  type="number"
                  placeholder="New Ticket Price (SOL)"
                  className="[appearance:textfield]
                    [&::-webkit-outer-spin-button]:appearance-none
                    [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <Button
                className="w-full h-12 bg-gradient-to-r from-green-500 to-green-700
                text-white font-medium text-md rounded-md cursor-pointer shadow-md
              hover:shadow-green-500/60 transition-all duration-300"
              >
                Set Price
              </Button>
            </div>
          </div>

          {/* Close Lottery */}
          <div className="bg-gradient p-6 rounded-md my-shadow">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm text-slate-300">
                  Recipient Address
                </label>
                <Input type="text" placeholder="Recipient Address" />
              </div>
              <Button
                className="w-full h-12 bg-red-600 hover:bg-red-700 text-white
                font-medium text-md rounded-md cursor-pointer shadow-md
                    hover:shadow-red-500/60 transition-all duration-300"
              >
                Close Lottery
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}