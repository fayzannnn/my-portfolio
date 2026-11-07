import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="grid-overlay pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-neon/10 blur-[110px]" />
      <div className="page-shell grid min-h-[calc(90vh-72px)] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/[.06] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-neon">
            <span className="glow-dot h-2 w-2 rounded-full bg-neon" />
            Open to full-stack opportunities
          </div>
          <p className="eyebrow">MERN full-stack developer</p>
          <h1 className="mt-5 max-w-4xl font-display text-6xl font-medium leading-[.84] tracking-[-.035em] text-white sm:text-8xl xl:text-9xl">
            I build
            <br />
            with
            <br />
            <span className="shimmer-text">intention.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            I build responsive, accessible web applications with MongoDB, Express, React and Node.js, and I am exploring how to bring ML into them.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="neon-button" href="#projects">Explore my work <ArrowRight size={16} /></a>
            <a className="outline-button" href="/resume.pdf" download><Download size={16} /> Download resume</a>
          </div>
          <div className="mt-8 flex items-center gap-4 text-zinc-500">
            <span className="font-mono text-xs uppercase tracking-wider">Connect</span>
            <a aria-label="GitHub profile" href="https://github.com/fayzannnn" target="_blank" rel="noreferrer" className="transition hover:text-neon"><Github size={18} /></a>
            <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/fayzan-shikalgar/" target="_blank" rel="noreferrer" className="transition hover:text-neon"><Linkedin size={18} /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .12 }} className="relative mx-auto flex min-h-[420px] w-full max-w-lg flex-col items-center justify-center overflow-hidden">
          <div className="seed-stage absolute inset-0" />
          <div className="seed-orbit" aria-hidden="true" />
          <div className="seed-core" aria-hidden="true" />
          <div className="absolute left-2 top-8 font-mono text-[10px] uppercase tracking-[.24em] text-amber-100/45 sm:left-7">
            <span className="block text-neon/80">01 / beginning</span>
            Curious by nature
          </div>
          <div className="absolute bottom-8 right-2 text-right font-mono text-[10px] uppercase tracking-[.24em] text-amber-100/45 sm:right-7">
            <span className="block text-neon/80">always in progress</span>
            <Typewriter words={["Full-stack developer", "MERN builder", "ML enthusiast"]} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
