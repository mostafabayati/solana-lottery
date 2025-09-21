"use client";
import { useForm, Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { FiCopy } from "react-icons/fi";
import { buyTicketSchema } from "@/validation/schemas";
import {
  Input,
  Button,
  LotteryStats,
  WinnersHistory,
  Game,
} from "@/components";

interface ITicketForm {
  numberOfTickets: number;
  referralAddress?: string;
}

export default function DashboardComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ITicketForm>({
    resolver: yupResolver(buyTicketSchema) as Resolver<ITicketForm>,
  });

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("HiROWdv24HQQGB4IGACTGVTb4uSC8zwZ5qCZjEWw7");
    toast.success("Copied!");
  };

  const onSubmit = (data: ITicketForm) => {
    console.log("Form Data:", data);
    toast.success("Tickets purchased successfully!");
    reset();
  };

  const onError = () => {
    const firstError = Object.values(errors)[0];
    if (firstError) toast.error(firstError.message as string);
  };

  return (
    <div className="min-h-screen text-white pt-[160px] md:pt-24">
      <div className="max-w-[90%] mx-auto py-6">
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          {/* How It Works */}
          <section className="bg-gradient flex-1 p-6 rounded-md my-shadow">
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
              as a Level 2 bonus, also sent directly to you.
              <span className="block">Start now and boost your rewards!</span>
            </p>
          </section>

          {/* Referral Section */}
          <section className="bg-gradient flex-1 p-6 rounded-md my-shadow">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              Invite Friends And Earn
            </h2>
            <p className="text-slate-300 mb-6">
              Grow your rewards by inviting friends! Earn 5% of every ticket
              they buy as a Level 1 bonus. Plus, 2% of tickets from their
              referrals as a Level 2 bonus.
            </p>

            <div className="group relative">
              <p className="font-bold mb-2">Your Referral Address</p>
              <p className="text-slate-500 text-sm mb-1">
                Share this address with friends to earn referral bonuses.
              </p>

              <div
                className="relative transition-all duration-200 cursor-pointer
                group-hover:bg-green-600/20 group-hover:shadow-[0_0_20px_rgba(34,197,94,0.8)]
                group-hover:border-green-500/10 rounded-lg"
              >
                <div
                  className="bg-emerald-950 px-2 py-3 rounded-lg font-mono
                  text-sm text-white"
                >
                  HiROWdv24HQQGB4IGACTGVTb4uSC8zwZ5qCZjEWw7
                  <button
                    onClick={handleCopyAddress}
                    className="absolute right-2 top-1/2 -translate-y-1/2
                    opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiCopy size={16} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Lottery Stats */}
        <LotteryStats />

        {/* Buy Tickets Form */}
        <section className="bg-gradient mb-6 py-8 rounded-md my-shadow">
          <h2 className="text-2xl font-bold mb-2 text-center text-green-400">
            Buy Tickets
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit, onError)}
            className="mx-auto px-8 space-y-8"
          >
            {/* Number of Tickets */}
            <div>
              <label className="block text-sm mb-1 font-medium text-slate-400">
                Number of Tickets
              </label>
              <Input
                type="number"
                {...register("numberOfTickets")}
                placeholder="Number of Tickets"
                className="outline-none transition-all [appearance:textfield]1
                        [&::-webkit-outer-spin-button]:appearance-none
                        [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>

            {/* Referral Address */}
            <div>
              <label className="block text-sm mb-1 font-medium text-slate-400">
                Referral Address (Optional)
              </label>
              <Input
                type="text"
                placeholder="Referral Address (Optional)"
                {...register("referralAddress")}
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-green-500 to-green-700
              text-white font-medium text-md rounded-md cursor-pointer shadow-md
              hover:shadow-green-500/60 transition-all duration-300"
            >
              Buy Ticket
            </Button>
          </form>
        </section>

        {/* Winners and Game */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          <div className="md:w-1/2">
            <WinnersHistory className="bg-gradient px-4 py-9 rounded-md my-shadow" />
          </div>
          <div className="md:w-1/2">
            <Game />
          </div>
        </div>
      </div>
    </div>
  );
}
