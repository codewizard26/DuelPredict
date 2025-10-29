"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { IconCoin, IconBolt, IconBrain, IconGauge, IconCircleCheck, IconPlus, IconArrowRight } from "@tabler/icons-react";

export default function Home() {
  return (
    <div className="min-h-dvh w-full bg-gradient-to-br from-[#0a0a0a] via-[#0f1124] to-[#000] text-white relative overflow-hidden">
      <AnimatedBackground />
      <main className="relative mx-auto max-w-6xl px-6 md:px-10 lg:px-12">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <TechStack />
        <Roadmap />
        <Footer />
      </main>
    </div>
  );
}

function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(88,28,135,0.35),transparent_60%),radial-gradient(30%_40%_at_0%_100%,rgba(16,185,129,0.18),transparent_60%),radial-gradient(30%_30%_at_100%_100%,rgba(59,130,246,0.2),transparent_60%)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.25]" />
      {/* Microchain nodes */}
      <motion.div
        className="absolute -top-6 left-8 h-3 w-3 rounded-full bg-emerald-400/70 shadow-[0_0_30px_rgba(16,185,129,0.6)]"
        animate={{ y: [0, 12, 0], x: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-10 h-2.5 w-2.5 rounded-full bg-fuchsia-400/70 shadow-[0_0_30px_rgba(232,121,249,0.6)]"
        animate={{ y: [0, -10, 0], x: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-12 left-1/4 h-2 w-2 rounded-full bg-sky-400/70 shadow-[0_0_30px_rgba(56,189,248,0.6)]"
        animate={{ y: [0, 8, 0], x: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80 glass">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Built on Linera Microchains
        </div>
        <h1 className="mt-6 bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-4xl font-bold leading-[1.1] text-transparent md:text-6xl">
          DuelPredict
        </h1>
        <p className="mt-4 text-lg text-white/70 md:text-xl">
          1v1 Prediction Market on Linera Microchains
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-emerald-500 px-6 py-3 font-medium text-white shadow-lg shadow-fuchsia-500/20 transition hover:opacity-90"
          >
            Join Waitlist
            <IconArrowRight size={18} />
          </a>
          <a
            href="#prototype"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            View Prototype
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="relative pb-10">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center text-white/70"
      >
        DuelPredict enables fun, scalable 1v1 predictions leveraging Linera’s microchain architecture for parallel, low-latency, low-fee settlements.
      </motion.p>
    </section>
  );
}

function Features() {
  const items = [
    { icon: <IconPlus className="text-fuchsia-300" />, title: "Create & Join Duels", desc: "Spin up a duel and challenge a friend or the community." },
    { icon: <IconCircleCheck className="text-emerald-300" />, title: "Winner Takes All", desc: "Clear payoffs with escrowed stakes and instant resolution." },
    { icon: <IconBrain className="text-sky-300" />, title: "AI Outcome Verification", desc: "Bring-your-own source or use AI-assisted oracle checks." },
    { icon: <IconGauge className="text-amber-300" />, title: "Fast, Low-Fee Settlements", desc: "Parallel microchains keep costs tiny and finality snappy." },
  ];
  return (
    <section className="relative py-14">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/10 p-2">{f.icon}</div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
            </div>
            <p className="mt-3 text-white/70">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: <IconPlus />, title: "Create Duel", desc: "Define stakes, topic, and deadline." },
    { icon: <IconCoin />, title: "Join Duel", desc: "Opponent matches stake to lock in." },
    { icon: <IconBrain />, title: "Outcome", desc: "Provide evidence or AI-assisted check." },
    { icon: <IconBolt />, title: "Winner", desc: "Payout settled on microchain." },
  ];
  return (
    <section className="relative py-16">
      <div id="prototype" className="sr-only" />
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-2xl font-semibold"
      >
        How It Works
      </motion.h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              {s.icon}
            </div>
            <h3 className="font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/70">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TechStack() {
  const logos = [
    { name: "Linera", src: "/globe.svg" },
    { name: "Next.js", src: "/next.svg" },
    { name: "Rust", src: "/window.svg" },
    { name: "Tailwind", src: "/vercel.svg" },
    { name: "Framer Motion", src: "/file.svg" },
  ];
  return (
    <section className="relative py-16">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-2xl font-semibold"
      >
        Tech Stack
      </motion.h2>
      <div className="grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 md:grid-cols-5">
        {logos.map((l, i) => (
          <motion.div
            key={l.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="glass flex h-24 w-full max-w-[180px] items-center justify-center rounded-2xl p-4"
            aria-label={l.name}
            title={l.name}
          >
            <Image src={l.src} alt={l.name} width={80} height={24} className="opacity-90" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Roadmap() {
  const phases = [
    { title: "Phase 1", subtitle: "Game-based prototype (coin flip)", color: "from-emerald-500/30 to-emerald-500/0" },
    { title: "Phase 2", subtitle: "AI oracle integration", color: "from-fuchsia-500/30 to-fuchsia-500/0" },
    { title: "Phase 3", subtitle: "Full 1v1 Market Launch", color: "from-sky-500/30 to-sky-500/0" },
  ];
  return (
    <section className="relative py-16" id="waitlist">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-2xl font-semibold"
      >
        Roadmap
      </motion.h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {phases.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur relative overflow-hidden`}
          >
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${p.color}`} />
            <div className="relative">
              <p className="text-sm text-white/60">{p.title}</p>
              <h3 className="mt-1 text-lg font-semibold">{p.subtitle}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-10 text-white/60 md:flex-row">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
        <span>Built on Linera Microchains</span>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" aria-label="Twitter" className="hover:text-white">Twitter</a>
        <a href="#" aria-label="GitHub" className="hover:text-white">GitHub</a>
        <a href="#" aria-label="Discord" className="hover:text-white">Discord</a>
      </div>
    </footer>
  );
}
