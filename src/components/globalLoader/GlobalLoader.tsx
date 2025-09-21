"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function GlobalLoader() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex space-x-2">
        <div className="w-4 h-4 bg-green-400 rounded-full animate-bounce"></div>
        <div
          className="w-4 h-4 bg-green-400 rounded-full animate-bounce
        [animation-delay:0.1s]"
        ></div>
        <div
          className="w-4 h-4 bg-green-400 rounded-full animate-bounce
        [animation-delay:0.2s]"
        ></div>
      </div>
    </div>
  );
}
