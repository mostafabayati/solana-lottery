"use client";
import { useMemo } from "react";
import Image from "next/image";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { toast } from "react-toastify";

export default function WalletMultiButton() {
  const { publicKey, connected, disconnect } = useWallet();
  const { setVisible } = useWalletModal();

  const address = useMemo(() => {
    return publicKey
      ? `${publicKey.toBase58().slice(0, 4)}...${publicKey
          .toBase58()
          .slice(-4)}`
      : "";
  }, [publicKey]);

  const copyToClipboard = () => {
    if (publicKey) navigator.clipboard.writeText(publicKey.toBase58());
    toast.success("Copied!");

  };

  const handleWalletClick = () => {
    if (!connected) setVisible(true);
  };

  const menuOptions = [
    {
      label: "Copy Address",
      onClick: copyToClipboard,
      activeClass: "ui-active:bg-emerald-700 hover:bg-emerald-700",
    },
    {
      label: "Change Wallet",
      onClick: () => setVisible(true),
      activeClass: "ui-active:bg-emerald-700 hover:bg-emerald-700",
    },
    {
      label: "Disconnect",
      onClick: disconnect,
      activeClass: "ui-active:bg-red-700 hover:bg-red-700",
    },
  ];

  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton
        onClick={handleWalletClick}
        className="h-12 px-5 bg-gradient-to-r from-green-500 to-green-700
        text-gray-100 font-semibold text-lg rounded-md
        cursor-pointer shadow-xl hover:shadow-green-500/60
        transition-all duration-300 border-none outline-none ring-0
        flex items-center gap-2"
      >
        {connected && (
          <div>
            <Image
              src="/phantom.svg"
              alt="Phantom"
              width={20}
              height={20}
              className="w-6 h-6"
            />
          </div>
        )}
        {connected ? address : "Select Wallet"}
      </MenuButton>

      {connected && (
        <MenuItems
          className="absolute right-0 mt-2 w-52 origin-top-right
          bg-gradient-to-br from-green-600 to-gray-900
          rounded-md shadow-lg ring-0 ring-black ring-opacity-5
          focus:outline-none z-50 py-2"
        >
          <div className="px-1">
            {menuOptions.map((item) => (
              <MenuItem
                key={item.label}
                as="button"
                onClick={item.onClick}
                className={`w-full text-left px-4 py-3 transition-colors
                  flex items-center gap-2 text-sm text-white
                  cursor-pointer ${item.activeClass}`}
              >
                {item.label}
              </MenuItem>
            ))}
          </div>
        </MenuItems>
      )}
    </Menu>
  );
}
