"use client";

import { motion } from "framer-motion";
import { Flame, MessageSquare, Lightbulb, Calendar, ChevronRight } from "lucide-react";

// Types
interface Repo {
  name: string;
  org: string;
  description: string;
  stars: string;
  heat: "high" | "medium" | "low";
  tags: string[];
}

interface RedditThread {
  title: string;
  upvotes: string;
  sentiment: "bullish" | "neutral" | "bearish";
  excerpt: string;
}

interface DailyIssue {
  date: string;
  issueNumber: number;
  repos: Repo[];
  redditThreads: RedditThread[];
  concept: {
    name: string;
    tagline: string;
    problem: string;
    solution: string;
    stack: string[];
    whyDifferent: string;
  };
}

const todayIssue: DailyIssue = {
  date: "March 25, 2026",
  issueNumber: 1,
  repos: [
    {
      name: "Deer-Flow 2.0",
      org: "ByteDance",
      description: "Modular multi-agent orchestration framework using LangGraph. 35K+ stars in 24 hours.",
      stars: "35.2k",
      heat: "high",
      tags: ["agents", "orchestration"],
    },
    {
      name: "Ollama",
      org: "Community",
      description: "Docker for AI — run Llama, Gemma, Mistral locally with one command.",
      stars: "82.5k",
      heat: "high",
      tags: ["local-llm", "deployment"],
    },
    {
      name: "Mamba-2",
      org: "State Space",
      description: "Post-transformer architecture crushing 1M+ token contexts efficiently.",
      stars: "12.8k",
      heat: "high",
      tags: ["architecture", "efficiency"],
    },
    {
      name: "NemoClaw",
      org: "Nvidia",
      description: "One-command installer for Nemotron models in OpenClaw ecosystem.",
      stars: "8.3k",
      heat: "medium",
      tags: ["privacy", "local"],
    },
    {
      name: "CrewAI",
      org: "Community",
      description: "Framework for role-playing AI agent teams with structured workflows.",
      stars: "24.1k",
      heat: "medium",
      tags: ["agents", "workflow"],
    },
  ],
  redditThreads: [
    {
      title: "GPT-5 Leak: 10x Reasoning Jump or Hype?",
      upvotes: "12k",
      sentiment: "neutral",
      excerpt: "Users dissect alleged benchmarks showing massive gains in multi-step reasoning...",
    },
    {
      title: "Mamba-2: Post-Transformer Era Begins",
      upvotes: "15k",
      sentiment: "bullish",
      excerpt: "Deep dive into efficiency on 1M+ token sequences. Many calling it revolutionary...",
    },
    {
      title: "EU AI Act: Small Labs Pivot to Open Source",
      upvotes: "8.2k",
      sentiment: "bullish",
      excerpt: "First fines for non-compliant models. Consensus: Regulation fueling OSS adoption...",
    },
  ],
  concept: {
    name: "GhostWriter Teams",
    tagline: "AI writer&apos;s rooms that capture your brand&apos;s soul",
    problem: "Enterprise content is either generic (AI) or slow (humans). Agencies charge $10K+ for voice guides that still produce robotic output.",
    solution: "A local multi-agent system where 3 specialized AIs debate your content like a writer&apos;s room. One pitches, one critiques tone, one fact-checks.",
    stack: ["CrewAI", "Ollama", "Qwen", "DeepSeek-V3", "Mamba-2"],
    whyDifferent: "Fully private, EU AI Act compliant, edge-deployable via 1-bit quantization. No API costs. No data leaks.",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function HeatIndicator({ level }: { level: "high" | "medium" | "low" }) {
  const config = {
    high: { color: "text-[var(--heat-high)]", bars: 3, label: "ON FIRE" },
    medium: { color: "text-[var(--heat-medium)]", bars: 2, label: "HEATING UP" },
    low: { color: "text-[var(--heat-low)]", bars: 1, label: "WARMING" },
  };
  
  const { color, bars, label } = config[level];
  
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1, 2, 3].map((idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: idx <= bars ? 1 : 0.2 }}
            className={`w-1 h-4 rounded-sm ${idx <= bars ? color.replace("text-", "bg-") : "bg-[var(--text-muted)]"}`}
          />
        ))}
      </div>
      <span className={`font-mono text-xs tracking-wider ${color}`}>{label}</span>
    </div>
  );
}

function SentimentGauge({ sentiment }: { sentiment: "bullish" | "neutral" | "bearish" }) {
  const fillWidth = sentiment === "bullish" ? "85%" : sentiment === "neutral" ? "50%" : "25%";
  
  return (
    <div className="space-y-2">
      <div className="sentiment-gauge">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: fillWidth }}
          transition={{ duration: 1, delay: 0.5 }}
          className="sentiment-gauge-fill"
        />
      </div>
      <div className="flex justify-between font-mono text-xs text-[var(--text-muted)]">
        <span>BEARISH</span>
        <span className={sentiment === "bullish" ? "heat-high" : sentiment === "neutral" ? "heat-medium" : ""}>
          {sentiment.toUpperCase()}
        </span>
        <span>BULLISH</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Scanline overlay */}
      <div className="fixed inset-0 scanlines z-50 pointer-events-none opacity-30" />
      
      {/* Header */}
      <header className="border-b border-[var(--text-muted)]/20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-10 h-10 bg-[var(--accent-primary)] flex items-center justify-center">
              <span className="font-display font-bold text-[var(--bg-primary)] text-xl">S</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight">SYNAPSE</h1>
              <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest">DAILY INTELLIGENCE</p>
            </div>
          </motion.div>
          
          <motion.nav 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-8 font-mono text-sm"
          >
            <a href="#repos" className="hover:text-[var(--accent-primary)] transition-colors">REPOS</a>
            <a href="#sentiment" className="hover:text-[var(--accent-primary)] transition-colors">SENTIMENT</a>
            <a href="#concept" className="hover:text-[var(--accent-primary)] transition-colors">CONCEPT</a>
            <a href="#archive" className="hover:text-[var(--accent-primary)] transition-colors">ARCHIVE</a>
          </motion.nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 md:py-32 border-b border-[var(--text-muted)]/20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="issue-badge">
                <Calendar className="w-4 h-4" />
                <span>{todayIssue.date}</span>
                <span className="text-[var(--text-muted)]">|</span>
                <span>ISSUE #{String(todayIssue.issueNumber).padStart(3, "0")}</span>
              </div>
              
              <h2 className="font-display text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight">
                WHAT&apos;S <span className="text-[var(--accent-primary)]">BURNING</span> IN AI TODAY
              </h2>
              
              <p className="text-xl text-[var(--text-secondary)] max-w-lg leading-relaxed">
                Trending repositories, Reddit sentiment analysis, and one audacious concept you could build this weekend.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#repos" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-[var(--bg-primary)] font-display font-semibold hover:opacity-90 transition-opacity"
                >
                  <Flame className="w-5 h-5" />
                  EXPLORE REPOS
                </a>
                <a 
                  href="#concept" 
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--accent-primary)] text-[var(--accent-primary)] font-display font-semibold hover:bg-[var(--accent-primary)]/10 transition-colors"
                >
                  <Lightbulb className="w-5 h-5" />
                  TODAY&apos;S CONCEPT
                </a>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="relative">
              <div className="absolute inset-0 bg-[var(--accent-primary)]/20 blur-3xl rounded-full" />
              <div className="relative bg-[var(--bg-secondary)] border border-[var(--text-muted)]/20 p-8">
                <div className="font-mono text-xs text-[var(--text-muted)] mb-4">TODAY&apos;S PULSE</div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">Trending Repos</span>
                    <span className="font-display text-2xl font-bold text-[var(--accent-primary)]">5</span>
                  </div>
                  <div className="h-px bg-[var(--text-muted)]/20" />
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">Reddit Threads</span>
                    <span className="font-display text-2xl font-bold">3</span>
                  </div>
                  <div className="h-px bg-[var(--text-muted)]/20" />
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">Overall Sentiment</span>
                    <span className="font-display text-2xl font-bold heat-medium">CAUTIOUSLY BULLISH</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Repos Section */}
      <section id="repos" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Flame className="w-8 h-8 text-[var(--accent-primary)]" />
            <h2 className="font-display text-3xl md:text-4xl font-bold">TRENDING REPOSITORIES</h2>
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {todayIssue.repos.map((repo) => (
              <motion.article
                key={repo.name}
                variants={itemVariants}
                className="repo-card group"
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-mono text-xs text-[var(--text-muted)] mb-1">{repo.org}</div>
                      <h3 className="font-display text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                        {repo.name}
                      </h3>
                    </div>
                    <div className="font-mono text-sm">★ {repo.stars}</div>
                  </div>
                  
                  <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                    {repo.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {repo.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-2 py-1 bg-[var(--bg-tertiary)] font-mono text-xs text-[var(--text-secondary)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <HeatIndicator level={repo.heat} />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sentiment Section */}
      <section id="sentiment" className="py-20 md:py-32 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <MessageSquare className="w-8 h-8 text-[var(--accent-primary)]" />
            <h2 className="font-display text-3xl md:text-4xl font-bold">REDDIT SENTIMENT</h2>
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-6"
          >
            {todayIssue.redditThreads.map((thread) => (
              <motion.article
                key={thread.title}
                variants={itemVariants}
                className="p-6 border border-[var(--text-muted)]/20 hover:border-[var(--accent-primary)]/30 transition-colors"
              >
                <div className="grid md:grid-cols-3 gap-6 items-center">
                  <div className="md:col-span-2">
                    <h3 className="font-display text-lg font-bold mb-2">{thread.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm">{thread.excerpt}</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-sm">
                      <span className="text-[var(--text-muted)]">↑</span>
                      <span>{thread.upvotes} upvotes</span>
                    </div>
                    <SentimentGauge sentiment={thread.sentiment} />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 p-8 border border-dashed border-[var(--text-muted)]/30 text-center"
          >
            <p className="font-mono text-sm text-[var(--text-muted)]">
              SOURCES: r/artificialintelligence, r/machinelearning, r/LocalLLaMA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Lightbulb className="w-8 h-8 text-[var(--accent-primary)]" />
            <h2 className="font-display text-3xl md:text-4xl font-bold">OUT-OF-THE-BOX CONCEPT</h2>
          </motion.div>
          
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="concept-spotlight"
          >
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold mb-2">{todayIssue.concept.name}</h3>
                  <p className="text-xl text-[var(--accent-secondary)] italic">{todayIssue.concept.tagline}</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-mono text-xs tracking-widest text-[var(--accent-primary)] mb-2">THE PROBLEM</h4>
                    <p className="text-[var(--text-secondary)] leading-relaxed drop-cap">
                      {todayIssue.concept.problem}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-mono text-xs tracking-widest text-[var(--accent-primary)] mb-2">THE SOLUTION</h4>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {todayIssue.concept.solution}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[var(--text-muted)] mb-4">TECH STACK</h4>
                  <div className="flex flex-wrap gap-3">
                    {todayIssue.concept.stack.map((tech) => (
                      <span 
                        key={tech}
                        className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--accent-primary)]/30 font-mono text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="p-6 bg-[var(--bg-primary)] border-l-4 border-[var(--accent-primary)]">
                  <h4 className="font-mono text-xs tracking-widest text-[var(--accent-primary)] mb-2">WHY IT&apos;S DIFFERENT</h4>
                  <p className="text-[var(--text-primary)]">{todayIssue.concept.whyDifferent}</p>
                </div>
                
                <div className="flex items-center gap-2 text-[var(--text-muted)] font-mono text-sm">
                  <span>BUILDABLE TODAY</span>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-[var(--accent-primary)]">100%</span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Archive Teaser */}
      <section id="archive" className="py-20 md:py-32 bg-[var(--bg-secondary)] border-t border-[var(--text-muted)]/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold mb-4">ARCHIVE</h2>
            <p className="text-[var(--text-secondary)] mb-8">
              Past issues, preserved. A living history of AI&apos;s evolution.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--text-muted)]/30 font-mono text-sm text-[var(--text-muted)]">
              <Calendar className="w-4 h-4" />
              <span>COMING SOON — DAILY UPDATES BEGIN MARCH 26</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[var(--text-muted)]/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-[var(--accent-primary)] flex items-center justify-center">
              <span className="font-display font-bold text-[var(--bg-primary)]">S</span>
            </div>
            <div>
              <p className="font-display font-bold">SYNAPSE DAILY</p>
              <p className="font-mono text-xs text-[var(--text-muted)]">Generated by Purple 💜🗡️</p>
            </div>
          </div>
          
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Auto-published daily at 7 AM &amp; 9 PM EST
          </p>
        </div>
      </footer>
    </main>
  );
}
