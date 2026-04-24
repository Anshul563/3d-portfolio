"use client";
import { motion } from "framer-motion";

const projects = [
  { title: "FireGround", desc: "Tournament Platform", tech: "Next.js, Firebase" },
  { title: "Framio", desc: "SaaS Visualizer", tech: "GSAP, Three.js" },
  { title: "PDF Tools", desc: "Productivity App", tech: "React, Node" },
];

export default function Projects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 max-w-7xl">
      {projects.map((project, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
          className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-cyan-500/50 transition-colors cursor-pointer group"
        >
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-400 mb-4">{project.desc}</p>
          <div className="text-xs font-mono text-cyan-500/80 uppercase tracking-tighter">
            {project.tech}
          </div>
        </motion.div>
      ))}
    </div>
  );
}