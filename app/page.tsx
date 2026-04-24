import Scene from "@/components/3d/Scene";

export default function Home() {
  return (
    <main className="relative text-white font-sans selection:bg-brand">
      <Scene />

      {/* HUD Navigation */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference">
        <div className="hud-border p-2">
          <h1 className="font-outfit font-bold text-xl tracking-tighter leading-none">
            ANSHUL<br />DIGITAL
          </h1>
        </div>
        
        <div className="hidden md:flex gap-12 font-outfit text-[10px] uppercase tracking-widest text-gray-400">
          <span className="text-white cursor-pointer hover:text-brand transition-colors">Navigation</span>
          <span className="cursor-pointer hover:text-brand transition-colors">Manifesto</span>
          <span className="cursor-pointer hover:text-brand transition-colors">Archive</span>
        </div>

        <div className="glass px-4 py-2 rounded-full text-[10px] uppercase tracking-widest border border-white/10">
          <span className="text-brand">●</span> Available for Freelance
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex items-center px-8 md:px-20 pointer-events-none">
        <div className="max-w-4xl">
          <h2 className="font-outfit text-7xl md:text-[140px] leading-[0.85] font-black uppercase tracking-tighter">
            Digital<br />
            <span className="italic font-light text-brand text-glow">Architect</span>
          </h2>
          <div className="mt-12 flex gap-4 items-center">
            <div className="h-px w-12 bg-brand" />
            <p className="font-outfit uppercase tracking-[0.3em] text-xs text-gray-400">
              Exploring the boundaries of 3D Web
            </p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="h-screen flex items-center justify-end px-8 md:px-20 pointer-events-none">
        <div className="glass p-12 max-w-lg border-l-2 border-brand relative hud-border">
          <div className="absolute -top-12 left-0 font-mono text-[10px] text-brand uppercase tracking-[0.4em]">
            Data Stream: Active // Buffer: 100%
          </div>
          <div className="absolute -top-4 -left-4 text-brand font-bold text-4xl">01</div>
          <h3 className="font-outfit text-3xl font-bold mb-6 uppercase">The Vision</h3>
          <p className="text-gray-400 leading-relaxed font-light">
            I believe that the web should be more than just flat pages. It should be an 
            experience—a world that you can inhabit and explore. My work blends 
            high-performance 3D graphics with intuitive UI to create unforgettable digital journeys.
          </p>
          <div className="mt-8 pt-8 border-t border-white/5 font-mono text-[8px] text-gray-600 grid grid-cols-2 gap-4">
            <div>CORE_FREQ: 5.2GHZ</div>
            <div>LATENCY: 0.002MS</div>
            <div>STATUS: OPTIMIZED</div>
            <div>SECTOR: 7-G</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="h-screen flex items-center px-8 md:px-20 pointer-events-none">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 w-full">
          <div className="hud-border p-8 glass relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 text-[8px] font-mono text-brand/30">0x2F9A</div>
            <h4 className="text-brand text-xs uppercase tracking-widest mb-4">Service 01</h4>
            <p className="text-2xl font-bold font-outfit uppercase">Creative Development</p>
          </div>
          <div className="hud-border p-8 glass relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 text-[8px] font-mono text-brand/30">0x7B12</div>
            <h4 className="text-brand text-xs uppercase tracking-widest mb-4">Service 02</h4>
            <p className="text-2xl font-bold font-outfit uppercase">3D Interaction Design</p>
          </div>
        </div>
      </section>


      {/* HUD Footer */}
      <footer className="fixed bottom-0 w-full p-8 flex justify-between items-end text-[10px] z-50 font-outfit uppercase tracking-widest text-gray-500">
        <div>
          <p>System Status: <span className="text-brand">Online</span></p>
          <p>Local Time: 11:04 AM IST</p>
        </div>
        
        <div className="flex gap-12">
          <span className="hover:text-brand cursor-pointer transition-colors">GitHub</span>
          <span className="hover:text-brand cursor-pointer transition-colors">LinkedIn</span>
          <span className="hover:text-brand cursor-pointer transition-colors">X</span>
        </div>

        <div className="text-right">
          <p>© 2026 ANSHUL DIGITAL</p>
          <p className="text-[8px] opacity-30 mt-1">45.523062, -122.676482</p>
        </div>
      </footer>
    </main>
  );
}