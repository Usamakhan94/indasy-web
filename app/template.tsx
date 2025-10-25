"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import LoadingScreen from "@/components/sections/LoadingScreen";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: DOMHighResTimeStamp) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const handleStart = () => setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000);
    handleStart();
  }, [pathname]);

  return (
    <>
      {children}
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
    </>
  );
}
