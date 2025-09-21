"use client";
import WalletConnectProvider from "@/providers/WalletConnectProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Header, GlobalLoader } from "@/components";

interface ILayout {
  children: React.ReactNode;
}

export default function Layout({ children }: ILayout) {
  return (
    <>
      <WalletConnectProvider>
        <Header />
        <GlobalLoader />
        {children}
        <ToastContainer theme="dark" position="bottom-right" autoClose={1500} />
      </WalletConnectProvider>
    </>
  );
}
