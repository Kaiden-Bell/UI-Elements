import { motion, useScroll, useTransform } from "motion/react";
import { 
  Terminal, 
  Play, 
  Activity, 
  Layers, 
  Volume2, 
  Monitor, 
  Cpu, 
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { useRef } from "react";
import silversLogo from "./Assets/silvers2.PNG";

const Nav = () => (
  <nav className="fixed top-0 left-0 w-full h-20 flex items-center justify-between px-10 z-50 backdrop-blur-md border-b border-white/10">
    <div className="flex items-center gap-4">
      {/* Replace with actual logo image: /logo.png */}
      <img 
        src={silversLogo}
        alt="Silvers Logo" 
        className="w-10 h-10 object-contain invert"
        referrerPolicy="no-referrer"
      />
      <span className="font-mono text-sm tracking-[0.3em] uppercase font-medium">Silvers.Project</span>
    </div>
    <div className="hidden md:flex gap-10 font-mono text-[10px] uppercase tracking-widest opacity-60">
      <a href="#" className="hover:opacity-100 transition-opacity">Showreel</a>
      <a href="#" className="hover:opacity-100 transition-opacity">Workflow</a>
      <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
      <span className="opacity-30">[ 2024 ]</span>
    </div>
  </nav>
);

const TacticalHUD = () => (
  <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
    <div className="absolute top-10 left-10 w-20 h-20 border-l border-t border-white/40" />
    <div className="absolute top-10 right-10 w-20 h-20 border-r border-t border-white/40" />
    <div className="absolute bottom-10 left-10 w-20 h-20 border-l border-b border-white/40" />
    <div className="absolute bottom-10 right-10 w-20 h-20 border-r border-b border-white/40" />
    <div className="absolute top-1/2 left-10 -translate-y-1/2 w-1 h-20 bg-white/20" />
    <div className="absolute top-1/2 right-10 -translate-y-1/2 w-1 h-20 bg-white/20" />
  </div>
);

const TechStat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-center py-3 border-b border-white/5 font-mono text-xs">
    <span className="opacity-40 uppercase">{label}</span>
    <span className="font-medium text-white">{value}</span>
  </div>
);

const DataViz = ({ label, percentage }: { label: string; percentage: number }) => (
  <div className="flex-1">
    <span className="block font-mono text-[10px] uppercase opacity-40 mb-2">{label}</span>
    <div className="h-0.5 bg-white/10 w-full relative overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "circOut" }}
        className="absolute h-full bg-white"
      />
    </div>
  </div>
);

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen">
      <Nav />

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-10 relative overflow-hidden">
        <TacticalHUD />
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 flex flex-col items-center md:items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="flex flex-col items-center md:items-start"
          >
            {/* Main Hero Logo - Replace with actual logo image */}
            <motion.img 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "circOut" }}
              src={silversLogo} 
              alt="Silvers" 
              className="w-full max-w-3xl object-contain mb-10 invert grayscale"
              referrerPolicy="no-referrer"
            />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="flex flex-col items-center md:items-start gap-2"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] text-white/40 uppercase tracking-[0.3em]">
                <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse" />
                Mission: Motion Architecture
              </div>
              <p className="font-mono text-sm max-w-md opacity-50 leading-relaxed text-center md:text-left">
                High-fidelity motion design and technical editing for tactical cinematics. 
                Architecting rhythm through visual precision.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 right-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] uppercase rotate-90 origin-right"
        >
          Scroll to Explore <ChevronRight size={12} />
        </motion.div>

        {/* Background Ambient Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      </section>

      {/* Grid Content */}
      <section className="max-w-[1400px] mx-auto px-10 pb-40 grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Tech Deck */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-4 glass-panel p-8 flex flex-col justify-between h-[450px]"
        >
          <div>
            <div className="flex items-center gap-2 mb-8 opacity-40">
              <Terminal size={14} />
              <span className="font-mono text-[10px] uppercase tracking-widest">Terminal / Tech Stack</span>
            </div>
            <TechStat label="Software" value="AE + PR + C4D" />
            <TechStat label="Workflow" value="60 FPS Native" />
            <TechStat label="Color" value="Log-C / ACES" />
            <TechStat label="Audio" value="Spatial Master" />
          </div>
          <div className="flex justify-between items-center pt-6">
            <span className="font-mono text-[10px] opacity-30 uppercase">System Status</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-emerald-500 uppercase">Operational</span>
            </div>
          </div>
        </motion.div>

        {/* Featured Edit */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-8 glass-panel h-[450px] relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://picsum.photos/seed/cod/1200/800?blur=2" 
            alt="Featured Project"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
            <div className="flex items-center gap-2 mb-4 opacity-60">
              <Play size={14} fill="white" />
              <span className="font-mono text-[10px] uppercase tracking-widest">Current Project</span>
            </div>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">Neon Recoil</h2>
            <div className="flex items-center gap-6 font-mono text-[10px] opacity-40 uppercase tracking-widest">
              <span>Premium Cinematic</span>
              <span>4K / 60FPS</span>
              <span>1:44</span>
            </div>
          </div>
          <button className="absolute top-10 right-10 z-30 p-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors">
            <ExternalLink size={18} />
          </button>
        </motion.div>

        {/* Data Viz Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-12 glass-panel p-10 flex flex-col md:flex-row gap-10 items-center"
        >
          <DataViz label="Precision Sync" percentage={98} />
          <DataViz label="VFX Complexity" percentage={85} />
          <DataViz label="Color Grading" percentage={92} />
        </motion.div>

        {/* Process Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-6 glass-panel p-10 h-[350px]"
        >
          <div className="flex items-center gap-2 mb-8 opacity-40">
            <Layers size={14} />
            <span className="font-mono text-[10px] uppercase tracking-widest">Process / 01</span>
          </div>
          <h3 className="text-2xl font-bold uppercase mb-6">Frame-by-Frame</h3>
          <p className="text-sm opacity-50 leading-relaxed max-w-md">
            Every sequence is hand-curated to ensure maximum impact and seamless flow. 
            We don't just cut clips; we build rhythm through visual architecture.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-6 glass-panel p-10 h-[350px]"
        >
          <div className="flex items-center gap-2 mb-8 opacity-40">
            <Volume2 size={14} />
            <span className="font-mono text-[10px] uppercase tracking-widest">Process / 02</span>
          </div>
          <h3 className="text-2xl font-bold uppercase mb-6">Sound Design</h3>
          <p className="text-sm opacity-50 leading-relaxed max-w-md">
            Layered foley and immersive soundscapes designed to make every shot felt. 
            Audio is the skeleton that supports the muscle of the visual.
          </p>
        </motion.div>

        {/* Footer Stats */}
        <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
          {[
            { icon: <Monitor size={16} />, label: "Resolution", val: "4K UHD" },
            { icon: <Activity size={16} />, label: "Frame Rate", val: "60 FPS" },
            { icon: <Cpu size={16} />, label: "Engine", val: "Mercury" },
            { icon: <Layers size={16} />, label: "Layers", val: "200+ Avg" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 flex flex-col gap-4"
            >
              <div className="opacity-30">{item.icon}</div>
              <div>
                <div className="font-mono text-[8px] uppercase tracking-widest opacity-30 mb-1">{item.label}</div>
                <div className="font-mono text-xs font-bold">{item.val}</div>
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-30">
            © 2024 Silvers.Project // All Rights Reserved
          </div>
          <div className="flex gap-10 font-mono text-[10px] uppercase tracking-widest opacity-50">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
