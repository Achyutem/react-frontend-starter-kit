"use client";

import { ModeToggle } from "@/components/themeToggle";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div>
      <header className="flex justify-between items-center px-4 py-2 border-b border-slate-600">
        <p>Dashboard</p>
        <ModeToggle />
      </header>

      <main className="flex justify-center items-center h-[80vh]">
        <motion.h1
          className="text-5xl font-bold text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Welcome to the Dashboard
        </motion.h1>
      </main>
    </div>
  );
}