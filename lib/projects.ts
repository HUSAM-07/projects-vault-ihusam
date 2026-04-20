export type ProjectStatus = "live" | "active";

/* ── Rich Content Block Types ───────────────────────────────── */

export type ContentBlock =
  | {
      type: "flow";
      title: string;
      centerNode: string;
      childNodes: string[];
    }
  | {
      type: "pipeline";
      title: string;
      steps: string[];
    }
  | {
      type: "code";
      label: string;
      code: string;
    }
  | {
      type: "split";
      panels: {
        label: string;
        content?: string;
        code?: string;
        checks?: string[];
      }[];
    }
  | {
      type: "callout";
      text: string;
      variant?: "info" | "warning" | "insight";
    }
  | {
      type: "metrics";
      metrics: { label: string; value: string; sub?: string }[];
    }
  | {
      type: "comparison";
      title: string;
      headers: string[];
      rows: string[][];
    };

/* ── Section & Project Types ────────────────────────────────── */

export interface ProjectSection {
  title: string;
  content: string;
  list?: string[];
  blocks?: ContentBlock[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  url: string | null;
  status: ProjectStatus;
  tags: string[];
  icon: "trading" | "ai-brain" | "terminal" | "research" | "content" | "dashboard";
  banner: string;
  stat?: string;
  date: string;
  sections: ProjectSection[];
  techStack: string[];
}

/* ── Project Data ───────────────────────────────────────────── */

export const projects: Project[] = [
  /* ─── Insight Hedge ─────────────────────────────────────── */
  {
    slug: "insight-hedge",
    name: "Insight Hedge",
    tagline: "A hedge fund team, minus the hedge fund.",
    banner: "/projects-banner/insight-hedge.jpg",
    description:
      "A fundamentals agent, a sentiment agent, and a macro agent walk into your watchlist. They argue. They vote. You get the memo. Built on LangGraph + Polygon. Clone it and run your own fund before breakfast.",
    url: "https://insight-hedge.ihusam.tech/",
    status: "live",
    tags: ["AI", "Trading", "Open Source", "LangGraph"],
    icon: "trading",
    date: "2025",
    techStack: ["Next.js", "LangGraph", "Polygon API", "Multi-Agent AI"],
    sections: [
      {
        title: "The Hedge Fund Has Seven Brains",
        content:
          "Most trading platforms give you one signal from one model and call it a day. Insight Hedge runs seven independent AI agents — each modeled after a legendary investor's strategy — and only surfaces a signal when they reach consensus.\n\nThink of it as a committee of expert analysts that never sleeps, never panics, and never chases a pump.",
        blocks: [
          {
            type: "flow",
            title: "Multi-Agent Consensus Architecture",
            centerNode: "Market Data Feed",
            childNodes: [
              "Value Agent",
              "Momentum Agent",
              "Contrarian Agent",
              "Macro Agent",
              "Quant Agent",
              "Sentiment Agent",
              "Risk Agent",
            ],
          },
        ],
      },
      {
        title: "Why This Exists",
        content:
          "Retail investors face a rigged game. Hedge funds spend millions on proprietary tools and teams of PhDs. Individual traders get a candlestick chart and a prayer.\n\nInsight Hedge levels the playing field. Not eventually. Not behind a paywall. Right now, open source.",
        list: [
          "Information Asymmetry: Institutions have tools you don't. Until now.",
          "Signal Noise: Twitter is not a trading strategy. Neither is your group chat.",
          "Complexity Barrier: The best strategies require expertise most people don't have time to acquire.",
        ],
      },
      {
        title: "How It Actually Works",
        content:
          "Each agent independently analyzes the market through its own lens. The system aggregates their outputs, weights by historical accuracy, and produces a consensus signal with a confidence score.\n\nNo black box. Every agent's reasoning is visible.",
        blocks: [
          {
            type: "pipeline",
            title: "Signal Generation Pipeline",
            steps: [
              "Live Market Data",
              "7 AI Agents",
              "Independent Analysis",
              "Consensus Engine",
              "Signal + Confidence",
            ],
          },
          {
            type: "split",
            panels: [
              {
                label: "What You Get",
                checks: [
                  "Consensus signals with confidence scores",
                  "Per-agent reasoning breakdowns",
                  "Historical accuracy tracking",
                  "Real-time market integration",
                ],
              },
              {
                label: "What It's Not",
                content:
                  "This is not financial advice. It's not a guaranteed-profit machine. It's a tool that gives you the same analytical firepower as the institutions — what you do with it is up to you.",
              },
            ],
          },
        ],
      },
      {
        title: "Open Source, Because Trust Is Earned",
        content:
          "The entire codebase is on GitHub. Every decision, every model, every signal — auditable. If you don't trust our signals, read the code. Fork it. Improve it.\n\nThat's the whole point.",
        blocks: [
          {
            type: "callout",
            text: "Insight Hedge is fully open source. The code that generates your signals is the same code running in production. No hidden sauce, no premium-only models.",
            variant: "insight",
          },
        ],
      },
    ],
  },

  /* ─── Hedge ─────────────────────────────────────────────── */
  {
    slug: "hedge",
    name: "Hedge",
    tagline: "Automated arbitrage detection for prediction markets",
    banner: "/projects-banner/hedge.jpg",
    description:
      "A Polymarket arbitrage scanner that automatically detects price discrepancies across prediction market outcomes, offering three distinct strategy modes for different risk appetites.",
    url: "https://hedge.ihusam.tech/",
    status: "live",
    tags: ["Trading", "Arbitrage", "Automation", "Polymarket"],
    icon: "trading",
    date: "2025",
    techStack: ["Next.js", "Polymarket API", "WebSocket", "CSS Modules"],
    sections: [
      {
        title: "The Math Doesn't Lie",
        content:
          "Prediction markets are beautiful in theory: prices reflect probabilities. But in practice? Prices misprice. Outcomes don't add up to 100%. And when they don't — that's free money.\n\nHedge finds those moments. Every 60 seconds.",
        blocks: [
          {
            type: "callout",
            text: "Arbitrage is when you can buy all possible outcomes for less than the guaranteed payout. It's not speculation — it's math.",
            variant: "info",
          },
        ],
      },
      {
        title: "Pick Your Risk",
        content:
          "Not everyone trades the same way. Some want guaranteed small wins. Others want to swing for the fences. Hedge gives you three modes — each with a different risk/reward profile.\n\nNo mode is \"better.\" They're different tools for different situations.",
        blocks: [
          {
            type: "comparison",
            title: "Strategy Breakdown",
            headers: ["Strategy", "Returns", "Win Rate", "Style"],
            rows: [
              ["Safe Hedge", "0–5%", "~80%", "Buy both sides, guaranteed small profit"],
              ["Quick Scalp", "7–10%", "~67%", "Fast $5 trades on short-duration markets"],
              ["Moon Shot", "~24%", "~60%", "Momentum-based, higher risk/reward"],
            ],
          },
        ],
      },
      {
        title: "What Happens Under the Hood",
        content:
          "Every minute, Hedge scans active Polymarket markets. It calculates the combined cost of all outcomes. When the total drops below the payout threshold — factoring in fees — it flags the opportunity.\n\nFor momentum trades, it tracks price velocity and volume spikes to identify high-conviction directional bets.",
        blocks: [
          {
            type: "pipeline",
            title: "Scan → Evaluate → Alert",
            steps: [
              "Polymarket API",
              "Price Scanner",
              "Strategy Filter",
              "Risk Check",
              "Opportunity Alert",
            ],
          },
          {
            type: "split",
            panels: [
              {
                label: "Portfolio Tracking",
                checks: [
                  "Real-time balance updates",
                  "Per-trade P&L breakdown",
                  "Full trade history log",
                  "Configurable $25–$500 budgets",
                ],
              },
              {
                label: "Scan Config",
                code: "Interval:  60 seconds\nMarkets:   All active\nMin edge:  0.5% after fees\nMax stake: User-configured",
              },
            ],
          },
        ],
      },
    ],
  },

  /* ─── Acumen ────────────────────────────────────────────── */
  {
    slug: "acumen",
    name: "Acumen / Glyph",
    tagline: "Head & Shoulders. Double Tops. Named the second they form.",
    banner: "/projects-banner/acumen.jpg",
    description:
      "Glyph reads the shapes in live Gold, Silver, BTC, and ETH charts and tells you what each one means. For traders who know the playbook but can't stare at four monitors. The pattern's job is to show up. Your job is to act on it.",
    url: "https://acumen.ihusam.tech/",
    status: "live",
    tags: ["AI", "Technical Analysis", "Crypto", "Chart Patterns"],
    icon: "trading",
    date: "2025",
    techStack: ["Next.js", "Claude 3.5 Sonnet", "Grok", "Binance WebSocket", "PWA"],
    sections: [
      {
        title: "Your Charts, Read by AI",
        content:
          "Technical analysis works. The problem is, it takes years to train your eyes to spot a Head & Shoulders forming in real-time. Acumen skips the training montage.\n\nIt watches every candle, on every timeframe, across every pair — and tells you what it sees. With a confidence score.",
        blocks: [
          {
            type: "flow",
            title: "Analysis Pipeline",
            centerNode: "Binance WebSocket Feed",
            childNodes: [
              "Pattern Detection",
              "Key Levels",
              "Trend Analysis",
              "Signal Generation",
            ],
          },
        ],
      },
      {
        title: "Two AI Brains, One Desk",
        content:
          "Acumen doesn't lock you into one model. Choose between Claude 3.5 Sonnet for nuanced pattern reasoning or Grok for rapid-fire analysis. Different models catch different things.\n\nThe best part? Switch between them on the same chart. Compare their reads. Make your own call.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Claude 3.5 Sonnet",
                content: "Deeper reasoning on complex multi-candle patterns. Better at identifying developing formations before they complete. Stronger contextual analysis.",
              },
              {
                label: "Grok",
                content: "Faster response times for rapid market moves. Concise signal-style outputs. Good for quick-scanning multiple pairs.",
              },
            ],
          },
        ],
      },
      {
        title: "What It Detects",
        content:
          "Not toy patterns. Real formations that professional traders use to make decisions. Each detection comes with a confidence score and suggested invalidation levels.",
        list: [
          "Head & Shoulders: Reversal patterns with neckline breakout targets",
          "Double Tops / Bottoms: Key reversal signals at support and resistance",
          "Wedges & Triangles: Continuation and breakout formations",
          "Support & Resistance: AI-calculated levels with confidence scoring",
          "Trend Channels: Dynamic support and resistance trendlines",
        ],
        blocks: [
          {
            type: "callout",
            text: "Every pattern detection includes the confidence score, the invalidation price, and the projected target. No vague signals — just actionable data.",
            variant: "insight",
          },
        ],
      },
      {
        title: "From Browser to Home Screen",
        content:
          "Acumen is a Progressive Web App. Install it on your phone, tablet, or desktop. It feels native. It works offline for cached data. And it's always one tap away.\n\nNo app store. No approval process. Just add to home screen.",
        blocks: [
          {
            type: "comparison",
            title: "Pricing Tiers",
            headers: ["Plan", "Price", "Analyses", "Features"],
            rows: [
              ["Starter", "Free", "3/day", "Basic pattern detection"],
              ["Professional", "$20/yr", "Unlimited", "Priority support + API access"],
              ["Enterprise", "$200/yr", "Unlimited", "Custom AI training + White-label"],
            ],
          },
        ],
      },
    ],
  },

  /* ─── Prompt Console ────────────────────────────────────── */
  {
    slug: "prompt-console",
    name: "Prompt Console",
    tagline: "A powerful prompt engineering platform",
    banner: "/projects-banner/prompt-console.webp",
    description:
      "Full-featured prompt optimization console with template management, batch testing, AI enhancement, usage analytics, and cost monitoring — powered by OpenRouter.",
    url: "https://prompt-console.ihusam.tech/",
    status: "live",
    tags: ["AI", "Prompts", "Developer Tool", "Analytics"],
    icon: "terminal",
    date: "2025",
    techStack: ["Next.js", "OpenRouter API", "Tailwind CSS", "Server Components"],
    sections: [
      {
        title: "Your Prompts Deserve a Workbench",
        content:
          "You wouldn't write production code in a sticky note. So why are you engineering prompts in a chat window?\n\nPrompt Console gives prompts the same treatment as code: version them, test them, measure them, optimize them. All in one place.",
        blocks: [
          {
            type: "flow",
            title: "The Prompt Engineering Workflow",
            centerNode: "Prompt Console",
            childNodes: [
              "Build",
              "Test",
              "Analyze",
              "Optimize",
              "Deploy",
            ],
          },
        ],
      },
      {
        title: "The Problem With Prompts Today",
        content:
          "AI is eating software. But the core artifact — the prompt — is still managed like it's 2020. Scattered across notebooks. Copy-pasted between projects. No way to know which version works best. No idea what it costs.\n\nThis is the gap.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Without Prompt Console",
                content:
                  "Prompts in random files. No versioning. No testing across models. No cost tracking. \"I think this version was better\" vibes.",
              },
              {
                label: "With Prompt Console",
                checks: [
                  "Structured template management",
                  "Batch testing across models",
                  "Per-prompt cost attribution",
                  "Version history with diffs",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Build, Test, Ship",
        content:
          "The platform is organized around three pillars — and each one has real depth.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Build",
                checks: [
                  "Workbench with live preview",
                  "Template management system",
                  "File organization and tagging",
                  "Variable injection and chaining",
                ],
              },
              {
                label: "Analytics",
                checks: [
                  "Usage tracking per prompt",
                  "Cost monitoring and attribution",
                  "Activity logs with timestamps",
                  "Batch processing results",
                ],
              },
            ],
          },
          {
            type: "code",
            label: "Example: Batch Test Config",
            code: "test:\n  prompt: \"summarize-article-v3\"\n  models:\n    - claude-3.5-sonnet\n    - gpt-4o\n    - gemini-pro\n  inputs:\n    - article_short.txt\n    - article_long.txt\n    - article_technical.txt\n  evaluate:\n    - accuracy\n    - cost\n    - latency",
          },
        ],
      },
      {
        title: "Powered by OpenRouter",
        content:
          "One API, every model. Prompt Console sits on top of OpenRouter, which means you can test your prompts against Claude, GPT, Gemini, Llama, Mistral — all without managing separate API keys.\n\nSwitch models in one click. Compare outputs side by side. Pick the best one for each use case.",
        blocks: [
          {
            type: "callout",
            text: "OpenRouter unifies 100+ AI models behind a single API. Prompt Console leverages this to let you test any prompt against any model — instantly.",
            variant: "info",
          },
        ],
      },
    ],
  },

  /* ─── PPN ───────────────────────────────────────────────── */
  {
    slug: "ppn",
    name: "PPN (Equitum)",
    tagline: "What your bank won't show you: how a PPN is actually built.",
    banner: "/projects-banner/ppn.jpg",
    description:
      "Pull the levers. Watch the zero-coupon bond and the option leg fight it out on a live chart. Change the participation rate and see who wins at maturity. Built for the 99% of PPN buyers who signed the term sheet without understanding the engineering.",
    url: "https://ppn.ihusam.tech/",
    status: "live",
    tags: ["Finance", "Visualization", "Derivatives", "Structured Products"],
    icon: "trading",
    date: "2025",
    techStack: ["Next.js", "Financial Modeling", "Interactive Charts", "Derivatives Pricing"],
    sections: [
      {
        title: "Structured Products, Unstructured Understanding",
        content:
          "Principal Protected Notes are one of the most elegant instruments in finance: you get your money back no matter what, plus upside if the market cooperates. Sounds too good to be true?\n\nIt's not — but the devil is in the details. And most people can't see the details because the math is opaque. PPN makes it visual.",
        blocks: [
          {
            type: "flow",
            title: "Anatomy of a PPN",
            centerNode: "Your Investment ($1,000)",
            childNodes: [
              "Zero-Coupon Bond",
              "Call Option",
              "Principal Protection",
              "Market Upside",
            ],
          },
        ],
      },
      {
        title: "Two Instruments, One Product",
        content:
          "Every PPN is really two things glued together. A zero-coupon bond that grows to guarantee your principal at maturity. And a call option that captures market upside.\n\nThe split between them depends on interest rates, volatility, and time to maturity. Change any of these — and the entire payoff profile shifts.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Zero-Coupon Bond",
                content:
                  "Purchased at a discount. Matures at face value. This component guarantees your initial investment is returned — regardless of what the market does.",
              },
              {
                label: "Call Option",
                content:
                  "The leftover capital buys market exposure. If the underlying asset rises, you participate in the upside — typically capped by a participation rate (e.g., 70% of S&P gains).",
              },
            ],
          },
          {
            type: "callout",
            text: "The higher the interest rate environment, the cheaper the bond component — which means more capital available for the option. This is why PPNs are more attractive when rates are high.",
            variant: "insight",
          },
        ],
      },
      {
        title: "What You Can't See Will Cost You",
        content:
          "PPNs sound great in a pitch deck. But embedded fees, issuer credit risk, and liquidity constraints can silently eat into your returns. Most investors never see these because they can't model the payoff themselves.\n\nPPN changes that.",
        list: [
          "Embedded Fees: The derivative overlay includes structuring costs that reduce your effective participation rate",
          "Issuer Risk: Your principal guarantee is only as good as the issuer's credit. If they default, so does your protection.",
          "Liquidity Lock: Exiting before maturity often means selling at a discount — or not being able to sell at all",
          "Participation Caps: You rarely get 100% of the upside. Understanding the effective rate is critical.",
        ],
      },
      {
        title: "Interactive, Not Static",
        content:
          "Drag a slider. Watch the payoff curve reshape. Change the maturity, the participation rate, the protection level. See exactly how each parameter affects your potential returns.\n\nThis isn't a PDF. It's a thinking tool.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Adjustable Parameters",
                checks: [
                  "Maturity (1–10 years)",
                  "Participation rate (50–100%)",
                  "Protection level (80–100%)",
                  "Underlying asset selection",
                  "Interest rate environment",
                ],
              },
              {
                label: "Visual Outputs",
                checks: [
                  "Payoff diagram across scenarios",
                  "Component allocation breakdown",
                  "Fee impact visualization",
                  "Comparison vs direct investment",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  /* ─── Gist ──────────────────────────────────────────────── */
  {
    slug: "gist",
    name: "Gist",
    tagline: "AI-powered document analysis and visual intelligence",
    banner: "/projects-banner/gist.webp",
    description:
      "Upload PDFs, websites, videos, or audio — then chat with your documents to extract structured insights, mind maps, infographics, flashcards, and more.",
    url: "https://gist.ihusam.tech/",
    status: "live",
    tags: ["AI", "Content", "NLP", "Document Intelligence"],
    icon: "content",
    date: "2025",
    techStack: ["Next.js", "TypeScript", "AI Models", "Google Drive API"],
    sections: [
      {
        title: "Everything In, Intelligence Out",
        content:
          "You have a 40-page PDF. You need the three things that actually matter. You don't have 40 minutes.\n\nGist takes anything — documents, web pages, videos, audio — and turns it into exactly the format you need. A mind map. A set of flashcards. A slide deck. A five-bullet summary.\n\nUpload once. Extract forever.",
        blocks: [
          {
            type: "flow",
            title: "The Gist Pipeline",
            centerNode: "Upload Any Content",
            childNodes: [
              "Mind Maps",
              "Flashcards",
              "Slide Decks",
              "Data Tables",
              "Reports",
            ],
          },
        ],
      },
      {
        title: "The Content Problem",
        content:
          "We produce more content than we can consume. Research papers, meeting recordings, technical docs, lecture videos — they pile up faster than anyone can process them.\n\nThe bottleneck isn't access. It's extraction. Getting the signal out of the noise. And doing it in a format that's actually useful.",
        blocks: [
          {
            type: "metrics",
            metrics: [
              { label: "Avg paper read time", value: "30min", sub: "Most get skimmed" },
              { label: "Retention from reading", value: "~10%", sub: "After 1 week" },
              { label: "Retention from flashcards", value: "~80%", sub: "Spaced repetition" },
              { label: "Formats supported", value: "6+", sub: "PDF, URL, video, audio..." },
            ],
          },
        ],
      },
      {
        title: "Chat With Your Documents",
        content:
          "Don't just summarize — converse. Ask Gist specific questions about your uploaded content. \"What methodology did they use?\" \"Summarize Section 3.\" \"Create flashcards from the key findings.\"\n\nThe AI has full context of your document. It doesn't hallucinate from general knowledge — it answers from your content.",
        blocks: [
          {
            type: "code",
            label: "Example Conversation",
            code: "You: What are the three main findings?\n\nGist: Based on the uploaded paper:\n  1. Treatment group showed 34% improvement\n  2. Effect was strongest in ages 25-35\n  3. No significant side effects observed\n\nYou: Create flashcards from Section 4\n\nGist: Generated 8 flashcards from \"Methodology\"\n  → Exported to your flashcard deck",
          },
        ],
      },
      {
        title: "Multi-Format In, Multi-Format Out",
        content:
          "Most tools handle PDFs. Gist handles everything. Paste a URL and it extracts the content. Upload a video and it transcribes and analyzes. Import from Google Drive with one click.\n\nThen choose your output: mind maps for visual thinkers, flashcards for studying, slide decks for presenting, data tables for analysis.",
        blocks: [
          {
            type: "split",
            panels: [
              {
                label: "Input Formats",
                checks: [
                  "PDF documents",
                  "Website URLs",
                  "Video files",
                  "Audio recordings",
                  "Google Drive import",
                  "Pasted text",
                ],
              },
              {
                label: "Output Formats",
                checks: [
                  "Mind maps",
                  "Infographics",
                  "Slide decks",
                  "Data tables",
                  "Flashcards & quizzes",
                  "Structured reports",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  /* ─── UniDash ───────────────────────────────────────────── */
  {
    slug: "unidash",
    name: "UniDash",
    tagline: "2,100 students open this every morning before class.",
    banner: "/projects-banner/unidash.webp",
    description:
      "Every syllabus, past paper, deadline, and campus resource your university scattered across five portals — in one tab. Built at BITS Pilani Dubai because nobody else was going to. Now the default homepage for thousands of students who just wanted to stop hunting for their own coursework.",
    url: "https://unidash.ihusam.tech/",
    status: "live",
    tags: ["Platform", "Education", "Full-Stack", "SaaS"],
    icon: "dashboard",
    stat: "2K+ daily",
    date: "2024",
    techStack: ["Next.js", "React", "Tailwind CSS", "Radix UI", "LMS/ERP Integration"],
    sections: [
      {
        title: "One Dashboard to Rule Them All",
        content:
          "University life means logging into five different platforms every day. LMS for course content. ERP for attendance. A random Google Sheet for PYQ papers. Another site for career services. It's fragmented, slow, and nobody remembers all the passwords.\n\nUniDash puts everything behind one login.",
        blocks: [
          {
            type: "metrics",
            metrics: [
              { label: "Daily Visits", value: "2,000+", sub: "Organic growth" },
              { label: "Users", value: "1,000+", sub: "Faculty & students" },
              { label: "Tools", value: "7+", sub: "Unified modules" },
              { label: "Campus", value: "BITS Dubai", sub: "Pilani campus" },
            ],
          },
        ],
      },
      {
        title: "The University Tech Stack Is Broken",
        content:
          "It's not that universities lack tools. They have too many — and none of them talk to each other.\n\nStudents spend hours per week just navigating between platforms. Finding the right resource on the right site. Checking attendance here, downloading handouts there. It's a tax on every student's time.",
        blocks: [
          {
            type: "flow",
            title: "Before UniDash: Platform Fragmentation",
            centerNode: "Student",
            childNodes: ["LMS", "ERP", "PYQ Sheets", "Career Portal", "Course Docs"],
          },
          {
            type: "callout",
            text: "Students navigate 5+ disconnected platforms daily for basic academic tasks. That's not a workflow — it's a maze.",
            variant: "warning",
          },
        ],
      },
      {
        title: "Everything a Student Needs",
        content:
          "Each module solves a real problem that students face every week. Not theoretical features — tools that grew out of actual frustration with the existing university systems.",
        blocks: [
          {
            type: "comparison",
            title: "UniDash Modules",
            headers: ["Module", "What It Does", "Replaces"],
            rows: [
              ["Attendance Tracker", "Monitor attendance across all courses", "Manual ERP checking"],
              ["Course Handouts", "Centralized course materials & syllabi", "Scattered Google Drives"],
              ["PYQ Analyzer", "Previous year papers with analysis", "Random shared folders"],
              ["Resume Builder", "Guided templates & optimization", "Blank Word documents"],
              ["Pathways", "Course planning & academic guidance", "Advisor office hours"],
              ["Career Services", "Internships & professional development", "Email newsletters"],
              ["LMS/ERP Access", "Direct integration with university systems", "Multiple logins"],
            ],
          },
        ],
      },
      {
        title: "Organic Growth, Real Impact",
        content:
          "UniDash wasn't marketed. There were no launch events, no ad campaigns. Students found it, used it, told their friends. Faculty adopted it because students were already there.\n\n2,000+ daily visits from a single campus. That's not traffic — that's utility.",
        blocks: [
          {
            type: "callout",
            text: "The best growth strategy is building something people actually need. UniDash grew entirely through word-of-mouth because it solved a problem every student at BITS Pilani Dubai faced daily.",
            variant: "insight",
          },
        ],
      },
    ],
  },

  /* ─── Tickr ─────────────────────────────────────────────── */
  {
    slug: "tickr",
    name: "Tickr",
    tagline: "Chat with the market. Trade inside the conversation.",
    banner: "/projects-banner/tickr.jpg",
    description:
      "\"What's EURUSD doing?\" → live candlestick. \"Give me a signal.\" → signal. \"Take the trade.\" → filled. All in one thread, powered by Deriv's WebSocket. The AI is your analyst. The chat is your terminal. Plus three built-in games — call the next tick, predict the next Boom spike, grid-trade synthetic indices.",
    url: "https://tickr.ihusam.tech/",
    status: "live",
    tags: ["AI", "Trading", "Chat", "Deriv"],
    icon: "trading",
    date: "2025",
    techStack: ["Next.js", "Deriv WebSocket", "AI Chat", "Synthetic Indices"],
    sections: [
      {
        title: "Markets at a Glance",
        content:
          "Tickr strips away the noise. No bloated dashboards, no 47 indicators nobody uses. Just clean, real-time price data for the assets you care about — with portfolio tracking and alerts built in.",
      },
    ],
  },

  /* ─── Paper Clip ─────────────────────────────────────────── */
  {
    slug: "paper-clip",
    name: "Paper Clip",
    tagline: "Capture, organize, and retrieve anything instantly",
    banner: "/projects-banner/paper-clip.webp",
    description:
      "A fast, minimal note-taking and clipping tool. Save web pages, text snippets, and files — then find them instantly with full-text search and smart tagging.",
    url: "https://paperclip.ihusam.tech/",
    status: "live",
    tags: ["Productivity", "Notes", "Search"],
    icon: "content",
    date: "2025",
    techStack: ["Next.js", "Full-text Search", "Tailwind CSS"],
    sections: [
      {
        title: "Save Now, Find Later",
        content:
          "Paper Clip is built around one principle: capturing something should take less than two seconds. Retrieving it should take even less. Everything else is noise.",
      },
    ],
  },

  /* ─── AUI Chat ───────────────────────────────────────────── */
  {
    slug: "aui-chat-ihusam",
    name: "AUI Chat",
    tagline: "AI-powered chat interface for the AUI community",
    banner: "/projects-banner/aui.jpg",
    description:
      "A conversational AI assistant tailored for the American University in the Emirates. Answers academic queries, guides students through university resources, and surfaces relevant information instantly.",
    url: "https://iai.ihusam.tech/",
    status: "live",
    tags: ["AI", "Education", "Chat"],
    icon: "ai-brain",
    date: "2025",
    techStack: ["Next.js", "Claude API", "RAG", "Tailwind CSS"],
    sections: [
      {
        title: "University Knowledge, Conversational Interface",
        content:
          "AUI Chat wraps university knowledge — policies, schedules, resources, FAQs — into a conversational interface. Students ask in plain English. They get direct answers, not a link to a PDF buried three clicks deep.",
      },
    ],
  },
];

/* ── Helpers ────────────────────────────────────────────────── */

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
