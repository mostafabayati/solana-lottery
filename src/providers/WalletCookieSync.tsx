"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useWallet } from "@solana/wallet-adapter-react";

const adminWallet = process.env.NEXT_PUBLIC_ADMIN_WALLET;

const WalletCookieSync = () => {
  const wallet = useWallet();
  const router = useRouter();
  const wasConnectedRef = useRef(false);

  useEffect(() => {
    if (wallet.connected && wallet.publicKey) {
      const address = wallet.publicKey.toBase58();
      const currentCookie = Cookies.get("walletAddress");

      if (!currentCookie || currentCookie !== address) {
        Cookies.set("walletAddress", address, {
          path: "/",
          sameSite: "strict",
          secure: window.location.protocol === "https:",
          expires: 1 / 24,
        });
        toast.success("Wallet connected successfully");
      }

      wasConnectedRef.current = true;

      if (address === adminWallet) {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    }
  }, [wallet.connected, wallet.publicKey, router]);

  useEffect(() => {
    if (!wallet.connected && !wallet.connecting && wasConnectedRef.current) {
      Cookies.remove("walletAddress");
      toast.info("Wallet disconnected");
      wasConnectedRef.current = false;
      router.push("/");
    }
  }, [wallet.connected, wallet.connecting, router]);

  return null;
};

export default WalletCookieSync;
