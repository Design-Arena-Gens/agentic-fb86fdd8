'use client';

import { SectionHeading } from "@/components/section-heading";
import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Expertise", href: "#expertise" },
  { label: "Case Studies", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "92%", label: "Avg. conversion uplift" },
  { value: "120+", label: "Products realigned" },
  { value: "36%", label: "Faster GTM cycles" },
];

const services = [
  {
    title: "Foresight Research",
    description:
      "In-depth audits, product immersion, and qualitative mapping that uncover invisible friction and future-state opportunity.",
    badge: "Discovery Sprints",
    accentClass: "from-accent-electric",
  },
  {
    title: "Signature Experience Design",
    description:
      "Design systems, interaction choreography, and motion identities engineered to scale across every touchpoint.",
    badge: "Design Language",
    accentClass: "from-accent-pulse",
  },
  {
    title: "Immersive Prototyping",
    description:
      "High-fidelity prototyping powered by real data, enabling executive alignment and confident, fast-tracked delivery.",
    badge: "Live Simulation",
    accentClass: "from-accent-neon",
  },
];

const caseStudies = [
  {
    title: "QuantumOS Interface",
    excerpt: "A reimagined spatial OS for a post-screen future, delivering adaptive clarity and intuitive depth.",
    industry: "Spatial Computing",
    metric: "+54% task efficiency",
    color: "from-[#1d1d1d] to-[#101010]",
  },
  {
    title: "Flux Commerce",
    excerpt: "Conversational commerce powered by AI guides, crafted for trust, hyper-personalization, and delight.",
    industry: "AI Retail",
    metric: "3.8x AOV lift",
    color: "from-[#151515] to-[#080808]",
  },
  {
    title: "NovaCare Atlas",
    excerpt: "Care intelligence platform layered with human warmth and clarity, driving confident decisions globally.",
    industry: "Digital Health",
    metric: "93 NPS",
    color: "from-[#191919] to-[#0b0b0b]",
  },
];

const process = [
  {
    title: "Empathic Intelligence",
    detail:
      "We embed with your teams, map signature flows, and surface behavioral patterns to architect experiences around intent.",
    phase: "01",
  },
  {
    title: "Visionary Blueprints",
    detail:
      "Cross-functional co-creation shapes north star journeys, motion grammar, and sound design into a tactile product story.",
    phase: "02",
  },
  {
    title: "Future-Proof Systems",
    detail:
      "Design languages, ops, and accessibility frameworks ready your teams to evolve and scale with clarity and velocity.",
    phase: "03",
  },
];

const testimonials = [
  {
    quote:
      "Nebula is the only partner we trust with product experiences that touch millions. They orchestrate clarity from chaos.",
    name: "Ivy Laurent",
    role: "Chief Experience Officer, Luma Labs",
  },
  {
    quote:
      "Their ability to forecast user needs and translate them into tangible, elegant interactions is unmatched.",
    name: "Daniel Kwon",
    role: "VP Product, Meridian AI",
  },
  {
    quote:
      "A masterclass in future-forward storytelling. They turned our vision into a living, breathing product universe.",
    name: "Sofia Mendes",
    role: "Founder, Halo Systems",
  },
];

const insights = [
  {
    title: "Designing for Autonomous Journeys",
    summary: "How adaptive UX patterns anticipate user intent in autonomous ecosystems.",
    date: "Jan 2025",
    readTime: "7 min read",
  },
  {
    title: "Motion Grammars for Trust",
    summary: "Micro-motions that reinforce credibility, transparency, and depth perception.",
    date: "Dec 2024",
    readTime: "5 min read",
  },
  {
    title: "Decoding Multi-Sensory UX",
    summary: "Layering sound, haptics, and visual cues for complete sensory immersion.",
    date: "Nov 2024",
    readTime: "9 min read",
  },
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeCurve },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <HeroGlows />
      <div className="absolute inset-x-0 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent blur" />
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-10 md:px-10 lg:px-16">
        <Navigation />
        <Hero />
        <section id="expertise" className="flex flex-col gap-12">
          <motion.div {...fadeUp}>
            <SectionHeading
              label="Our Expertise"
              title="Designing luminous experiences that feel inevitable."
              kicker="From strategic foresight to atomic interaction craft, we architect experiences that move with your users and accelerate product-market resonance."
            />
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <motion.article
                key={service.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
                className="group glass-panel relative flex flex-col gap-6 rounded-3xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                    {service.badge}
                  </span>
                  <span
                    className={`size-10 rounded-full bg-gradient-to-br ${service.accentClass} to-white/10 opacity-70 transition-all duration-500 group-hover:opacity-100`}
                  />
                </div>
                <h3 className="font-display text-2xl text-silver">{service.title}</h3>
                <p className="text-sm text-white/60">{service.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-accent-electric transition group-hover:text-silver">
                  Explore capability
                  <ArrowIcon />
                </span>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="work" className="flex flex-col gap-12">
          <motion.div {...fadeUp}>
            <SectionHeading
              label="Selected Work"
              title="Case studies engineered for tomorrow's product realities."
              kicker="Each engagement pairs deep user empathy with radical experimentation to realise award-winning digital ecosystems."
            />
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: index * 0.1, ease: easeCurve }}
                className={`relative overflow-hidden rounded-4xl bg-gradient-to-br ${item.color} p-6 pb-20`}
              >
                <div className="absolute inset-0">
                  <div className="absolute -inset-20 bg-[radial-gradient(circle_at_30%_20%,rgba(0,240,255,0.25),transparent_55%)] opacity-70" />
                  <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(176,102,255,0.15),transparent)] mix-blend-screen" />
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22 fill=%22none%22 viewBox=%220 0 40 40%22%3E%3Cpath d=%22M0 39.5h40M39.5 0v40%22 stroke=%22rgba(255,255,255,0.04)%22/%3E%3C/svg%3E')] opacity-40" />
                </div>
                <div className="relative flex flex-col gap-4">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60 backdrop-blur-xl">
                    {item.industry}
                  </span>
                  <h3 className="font-display text-3xl text-white drop-shadow-neon">{item.title}</h3>
                  <p className="max-w-xs text-sm text-white/70">{item.excerpt}</p>
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/40">
                  <span>{item.metric}</span>
                  <span className="inline-flex items-center gap-1 text-white/60">
                    Dive deeper <ArrowIcon />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="glass-panel relative overflow-hidden rounded-5xl p-12">
          <BackgroundMesh />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div {...fadeUp} className="flex flex-col gap-10">
              <SectionHeading
                label="Result Stories"
                title="Our partners deliver future-shaping products with soul."
                kicker="Multi-disciplinary teams transform insights into living systems, scaling with your business and your users."
              />
              <div className="grid gap-6 md:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                    <p className="font-display text-4xl text-silver">{stat.value}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 text-sm text-white/70 md:grid-cols-2">
                <p className="glass-panel rounded-3xl border border-white/5 bg-white/[0.03] p-6">
                  &ldquo;Nebula&rsquo;s systems thinking gave us a language to ship faster while elevating craft. They encoded our brand directly into our product.&rdquo;
                </p>
                <p className="glass-panel rounded-3xl border border-white/5 bg-white/[0.03] p-6">
                  &ldquo;Their prototypes feel like the future. They rally leadership, engineering, and brand around one shared vision.&rdquo;
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: easeCurve }}
              className="flex flex-col gap-6 rounded-[36px] border border-white/10 bg-white/10 p-10 shadow-glow-xl"
            >
              <span className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent-electric">
                Immersive Prototype • 2025 Ready
              </span>
              <p className="font-display text-3xl leading-tight text-silver">
                Feel how a signature experience is orchestrated before any code ships.
              </p>
              <div className="relative h-56 overflow-hidden rounded-3xl border border-white/10">
                <div className="absolute inset-0 bg-[conic-gradient(from_120deg_at_50%_50%,rgba(0,240,255,0.4),rgba(176,102,255,0.2),rgba(57,255,20,0.25),transparent_70%)] animate-float-slow" />
                <div className="absolute inset-[1px] rounded-[26px] bg-black/40 backdrop-blur-3xl shadow-glow-inner" />
                <div className="relative flex h-full flex-col justify-between p-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.4em] text-white/50">Guided Flow</span>
                    <p className="mt-3 font-display text-xl text-white">Adaptive onboarding, tuned to user intent.</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/60">
                    <span className="relative inline-flex size-6 items-center justify-center rounded-full border border-accent-electric/40 text-accent-electric">
                      <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent-electric/30" />
                      ●
                    </span>
                    Live eye-tracking & sentiment overlay
                  </div>
                </div>
              </div>
              <Link
                href="#contact"
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-accent-electric via-accent-pulse to-accent-neon px-6 py-3 text-sm font-semibold text-black transition hover:drop-shadow-neon"
              >
                Request a private walk-through
                <ArrowIcon />
              </Link>
            </motion.div>
          </div>
        </section>

        <section id="process" className="flex flex-col gap-12">
          <motion.div {...fadeUp}>
            <SectionHeading
              label="Process"
              title="Purpose-built for teams shipping bold, resilient products."
              kicker="A hybrid ritual of research, vision orchestration, and scalable systems that keeps teams aligned and energized."
            />
          </motion.div>
          <div className="relative grid gap-6 lg:grid-cols-3">
            <div className="absolute inset-y-0 left-1/3 hidden border border-dashed border-white/10 lg:block" />
            <div className="absolute inset-y-0 left-2/3 hidden border border-dashed border-white/10 lg:block" />
            {process.map((stage, index) => (
              <motion.article
                key={stage.phase}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.85, delay: index * 0.1 }}
                className="glass-panel relative flex flex-col gap-6 rounded-4xl p-8"
              >
                <span className="text-sm uppercase tracking-[0.4em] text-white/50">{stage.phase}</span>
                <h3 className="font-display text-2xl text-silver">{stage.title}</h3>
                <p className="text-sm text-white/60">{stage.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeading
            label="Client Praise"
            title="Trusted by vision-led founders, unicorns, and Fortune 50 innovators."
            kicker="Relationships grounded in transparency, rapid experimentation, and measurable impact."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <motion.blockquote
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="glass-panel flex flex-col gap-6 rounded-4xl p-8"
              >
                <p className="text-sm text-white/70">{item.quote}</p>
                <div className="flex flex-col text-xs uppercase tracking-[0.3em] text-white/40">
                  <span className="text-white/70">{item.name}</span>
                  <span>{item.role}</span>
                </div>
              </motion.blockquote>
            ))}
          </div>
        </section>

        <section id="insights" className="flex flex-col gap-12">
          <SectionHeading
            label="Insights"
            title="Signals from the edge of product, motion, and AI craftsmanship."
            kicker="Stay ahead with reflections from our strategists, systems designers, and technologists."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8 }}
                className="group relative flex flex-col gap-6 overflow-hidden rounded-4xl border border-white/10 bg-carbon-900/60 p-7 transition hover:border-accent-electric/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/40">
                  <span>{item.date}</span>
                  <span>{item.readTime}</span>
                </div>
                <h3 className="relative font-display text-2xl text-silver">{item.title}</h3>
                <p className="relative text-sm text-white/60">{item.summary}</p>
                <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-accent-electric">
                  Read narrative
                  <ArrowIcon />
                </span>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="glass-panel relative overflow-hidden rounded-5xl px-10 py-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,240,255,0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(176,102,255,0.2),transparent_45%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,10,10,0.9),rgba(10,10,10,0.4))]" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/60">
                Start a conversation
              </span>
              <h2 className="font-display text-4xl leading-tight text-silver md:text-5xl">
                Let&apos;s architect the next iconic product experience.
              </h2>
              <p className="text-sm text-white/60">
                Share your vision and we will craft a bespoke immersion session-complete with foresight insights and a strategic activations roadmap.
              </p>
              <div className="grid gap-3 text-xs uppercase tracking-[0.3em] text-white/40 sm:grid-cols-2">
                <span className="rounded-3xl border border-white/10 bg-black/30 px-5 py-4 text-white/70">
                  2-week immersion sprint
                </span>
                <span className="rounded-3xl border border-white/10 bg-black/30 px-5 py-4 text-white/70">
                  Global, hybrid collaboration
                </span>
              </div>
            </div>
            <form className="glass-panel relative flex w-full max-w-md flex-col gap-4 rounded-4xl border border-white/10 p-8 shadow-glow-xl">
              <InputField label="Name" type="text" placeholder="Ava Reynolds" />
              <InputField label="Email" type="email" placeholder="ava@visionary.co" />
              <InputField label="Company" type="text" placeholder="Visionary Labs" />
              <label className="flex w-full flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
                Project Goals
                <textarea
                  className="h-28 rounded-3xl border border-white/10 bg-black/40 px-5 py-4 text-sm text-white/80 outline-none transition focus:border-accent-electric focus:ring-0"
                  placeholder="Tell us about the product momentum you want to create..."
                />
              </label>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-accent-electric via-accent-pulse to-accent-neon px-6 py-3 text-sm font-semibold text-black transition hover:drop-shadow-neon"
              >
                Schedule immersion call
                <ArrowIcon />
              </button>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

function Navigation() {
  return (
    <nav className="glass-panel relative flex items-center justify-between rounded-full border border-white/10 px-6 py-4">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-white/50">
        <span className="relative flex size-3 items-center justify-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent-electric/30" />
          <span className="relative inline-block size-2 rounded-full bg-accent-electric" />
        </span>
        Nebula Studio
      </div>
      <div className="hidden items-center gap-7 text-xs uppercase tracking-[0.35em] text-white/50 md:flex">
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative transition duration-300 hover:text-silver"
          >
            {item.label}
            <span className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-gradient-to-r from-accent-electric to-accent-pulse transition-transform duration-300 ease-out group-hover:scale-x-100" />
          </Link>
        ))}
      </div>
      <Link
        href="#contact"
        className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/60 transition hover:text-silver"
      >
        Start Project
        <ArrowIcon />
      </Link>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative flex flex-col gap-12 pt-10">
      <div className="absolute inset-x-0 -top-24 mx-auto h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.45),rgba(10,10,10,0))] blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div {...fadeUp} className="flex flex-col gap-8">
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
            UI/UX Futurescapers
            <span className="size-2 rounded-full bg-accent-electric" />
          </div>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.05] text-silver md:text-6xl lg:text-7xl">
            We choreograph digital experiences that feel sentient, seamless, and inevitable.
          </h1>
          <p className="max-w-2xl text-sm text-white/70 md:text-base">
            Nebula Studio is a UI/UX design agency architecting flagship products for vision-led brands. Through speculative foresight and precision craft, we compress the distance between your ambition and your users&apos; brightest moments.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-accent-electric via-accent-pulse to-accent-neon px-8 py-3 text-sm font-semibold text-black transition hover:drop-shadow-neon"
            >
              Book immersion call
              <ArrowIcon />
            </Link>
            <Link
              href="#work"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 px-7 py-3 text-sm font-semibold text-white/70 transition hover:border-accent-electric/40 hover:text-silver"
            >
              See signature work
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeCurve }}
          className="glass-panel relative overflow-hidden rounded-5xl border border-white/10 p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(176,102,255,0.25),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(0,240,255,0.2),transparent_45%)]" />
          <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/50">
            <span>Sonic Motion Grid</span>
            <span>v5.1</span>
          </div>
          <div className="relative h-72 overflow-hidden rounded-4xl border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,240,255,0.35),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(176,102,255,0.35),transparent_45%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(10,10,10,0.6))]" />
            <div className="absolute inset-0 bg-[conic-gradient(from_120deg_at_50%_50%,rgba(0,240,255,0.2),rgba(176,102,255,0.2),rgba(57,255,20,0.18),transparent_70%)] animate-float-slow" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22%3E%3Cg fill=%22none%22 stroke=%22rgba(255,255,255,0.05)%22 stroke-width=%22.6%22%3E%3Cpath d=%22M0 .3h60M0 20.3h60M0 40.3h60M0 60.3h60%22/%3E%3Cpath d=%22M.3 0v60M20.3 0v60M40.3 0v60M60.3 0v60%22/%3E%3C/g%3E%3C/svg%3E')]" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/50">
              <span>Multi-sensory system</span>
              <span>Live prototype</span>
            </div>
          </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Realtime KPI</p>
                <p className="mt-2 font-display text-3xl text-silver">+18%</p>
                <p className="text-xs text-white/60">Retention acceleration</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Signal</p>
                <p className="mt-2 font-display text-3xl text-silver">88</p>
                <p className="text-xs text-white/60">Experience resonance score</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroGlows() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-64 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.32),rgba(10,10,10,0))] blur-3xl" />
      <div className="absolute -bottom-40 left-[10%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(176,102,255,0.3),rgba(10,10,10,0))] blur-3xl" />
      <div className="absolute -bottom-60 right-[5%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.25),rgba(10,10,10,0))] blur-3xl" />
    </div>
  );
}

function BackgroundMesh() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-mesh-radiance opacity-90" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22 viewBox=%220 0 160 160%22%3E%3Cg fill=%22none%22 stroke=%22rgba(255,255,255,0.04)%22 stroke-width=%22.5%22%3E%3Cpath d=%22M0 .25h160M0 40.25h160M0 80.25h160M0 120.25h160M0 160.25h160%22/%3E%3Cpath d=%22M.25 0v160M40.25 0v160M80.25 0v160M120.25 0v160M160.25 0v160%22/%3E%3C/g%3E%3C/svg%3E')] opacity-35 mix-blend-soft-light" />
    </div>
  );
}

function InputField({
  label,
  ...props
}: {
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
      {label}
      <input
        className="rounded-full border border-white/10 bg-black/40 px-5 py-3.5 text-sm text-white/80 outline-none transition focus:border-accent-electric focus:ring-0"
        {...props}
      />
    </label>
  );
}

function Footer() {
  return (
    <footer className="mt-10 flex flex-col gap-6 border-t border-white/5 pt-10 text-xs uppercase tracking-[0.3em] text-white/40 md:flex-row md:items-center md:justify-between">
      <span className="flex items-center gap-3 text-white/60">
        © {new Date().getFullYear()} Nebula Studio
      </span>
      <div className="flex flex-wrap gap-4">
        <Link href="mailto:hello@nebulastudio.design" className="transition hover:text-silver">
          hello@nebulastudio.design
        </Link>
        <Link href="#expertise" className="transition hover:text-silver">
          Expertise
        </Link>
        <Link href="#work" className="transition hover:text-silver">
          Work
        </Link>
        <Link href="#insights" className="transition hover:text-silver">
          Insights
        </Link>
      </div>
    </footer>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 12L12 4M12 4H5.5M12 4V10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
