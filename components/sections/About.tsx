"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="relative z-10 max-w-4xl px-6">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative group"
      >
        {/* Decorative Background Glow */}
        <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

        {/* Glassmorphism Card */}
        <div className="relative p-8 md:p-12 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="h-1 w-12 bg-cyan-400 rounded-full" />
              <span className="text-cyan-400 font-mono tracking-widest uppercase text-sm">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Designing digital <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-500">
                experiences that matter.
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              I’m a Frontend Developer based in India, specializing in building
              high-performance SaaS applications. My approach blends 
              <span className="text-white"> technical precision</span> with 
              <span className="text-white"> minimalist design</span>. 
            </p>

            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              Currently, I'm deep-diving into the world of creative coding with 
              Three.js and GSAP to push the boundaries of what’s possible on the 
              modern web.
            </p>

            {/* Quick Stats/Tags */}
            <div className="flex flex-wrap gap-3 pt-4">
              {["India Based", "Full-Stack Ready", "UI/UX Obsessed"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1 rounded-full border border-white/5 bg-white/5 text-xs text-gray-300 font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}