"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center z-10"
    >
      <h1 className="text-7xl font-bold bg-clip-text text-transparent bg-linear-to-b from-white to-gray-500 tracking-tighter">
        Anshul Shakya
      </h1>
      <p className="text-cyan-400 font-mono mt-4 text-xl uppercase tracking-widest">
        Frontend Developer & 3D Web Enthusiast
      </p>
    </motion.div>
  );
}