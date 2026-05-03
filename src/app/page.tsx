"use client";

import { useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const EXPERIENCES = [
  {
    period: "Jan 2026 – Present",
    title: "AI + Playwright MCP Testing Tool",
    subtitle: "AI Innovation — Independent R&D",
    bullets: [
      "Built a working POC that accepts natural language instructions, executes automated browser tests via Playwright + MCP tools, and generates structured test reports — demonstrating LLM-driven test execution at production scale.",
      "Presented findings directly to management, influencing the team's next-generation automation roadmap.",
    ],
    stack: ["Python", "Playwright", "Ollama", "FastAPI", "MCP Tools"],
  },
  {
    period: "Dec 2025 – Jan 2026",
    title: "Agentic AI Support Chatbot",
    subtitle: "AI Innovation — POC",
    bullets: [
      "Designed and built an agentic AI chatbot for customer support using tool-calling to query live databases and PowerBI APIs in real time.",
      "Combined RAG with file-based knowledge sources for multi-step reasoning, enabling support agents to resolve incidents with accurate, context-aware responses.",
    ],
    stack: ["Python", "FastAPI", "Ollama", "PowerBI API", "RAG", "Agentic AI"],
  },
  {
    period: "Oct 2025 – Feb 2026",
    title: "Playwright Automation Framework",
    subtitle: "Enterprise E2E Framework",
    bullets: [
      "Built an end-to-end Playwright framework from scratch; led team of 4 engineers to deliver in 10 days vs. 20-day estimate — 50% ahead of schedule.",
      "Conducted 4 knowledge transfer sessions for 42 engineers across teams, enabling full independent adoption.",
    ],
    stack: ["Python", "Playwright", "BrowserStack", "CI/CD"],
  },
  {
    period: "Mar – Nov 2025",
    title: "Data Migration — Large-Scale E-Commerce",
    subtitle: "Platform Version Migration",
    bullets: [
      "Built multiple validation services from scratch supporting a large-scale platform version migration with zero data loss.",
      "Bridged onshore/offshore teams, coordinated requirements, and drove stakeholder sign-off under high-pressure delivery windows.",
    ],
    stack: ["Python", "Java", "Spring Boot", "AWS"],
  },
  {
    period: "2022 – Present",
    title: "Snapfish SQAT Platform",
    subtitle: "Primary Platform Ownership",
    bullets: [
      "Reduced deployment time from 3 hours to 20 minutes via optimized CI/CD pipelines (Jenkins, Terraform).",
      "Cut service downtime from 1 hour to under 5 minutes; reduced failure resolution from 2 days to 8 hours.",
      "Migrated legacy Java/Hibernate to Spring Boot; Ruby on Rails to Node.js/Express. Designed secure APIs with JWT and OAuth2.",
    ],
    stack: ["Java", "Spring Boot", "Selenium 4", "Jenkins", "Terraform", "AWS Lambda", "EC2", "S3", "RDS"],
  },
  {
    period: "2020 – 2022",
    title: "YearBook Enterprise Platform",
    subtitle: "Full-Stack Service Platform",
    bullets: [
      "Contributed to a large-scale enterprise platform with dynamic multi-database Spring Boot services and real-time Splunk observability.",
      "Participated in TestNG to Jest framework migration; resolved service bottlenecks with measurable response-time improvements.",
    ],
    stack: ["Spring Boot", "Java", "Node.js", "Splunk", "Jest"],
  },
];

const PROJECTS = [
  {
    name: "Campaign-Craft",
    description:
      "Multi-agent AI sales campaign generator with 7 specialized agents (planner, use case, target finder, content, pitch, web scraper, proposal), real-time SSE streaming, and multi-AI provider support.",
    stack: ["FastAPI", "React", "Python", "Claude", "GPT", "Gemini"],
    github: "https://github.com/kumarganeshmagam/campaign-craft",
    live: null,
    status: "live",
  },
  {
    name: "Job Agent",
    description:
      "Autonomous multi-agent job application system. Gemini AI resume matching and keyword injection, Gmail OAuth2, SQLite tracking, Rich terminal + WebSocket dashboards.",
    stack: ["Python", "Playwright", "Gemini AI", "FastAPI", "SQLite"],
    github: "https://github.com/kumarganeshmagam/jobagent",
    live: null,
    status: "live",
  },
  {
    name: "Focus",
    description:
      "AI-enabled productivity app (todo, notes, blogs) with multi-provider LLM integration — Ollama, OpenAI, Claude, Gemini. Live on Vercel.",
    stack: ["Next.js 15", "TypeScript", "Tailwind", "Ollama"],
    github: "https://github.com/kumarganeshmagam/focus-app",
    live: "https://ai-todo-app-omega.vercel.app",
    status: "live",
  },
  {
    name: "Auto Job Apply",
    description:
      "Job orchestrator for Naukri, LinkedIn, and Foundit with AI match scoring, portal automation, and application tracking.",
    stack: ["Python", "Playwright", "AI Matching"],
    github: "https://github.com/kumarganeshmagam/auto-job-apply",
    live: null,
    status: "live",
  },
  {
    name: "Weather App",
    description:
      "Full-stack weather application with real-time data, location search, and forecasts. Clean FastAPI backend with vanilla JS frontend.",
    stack: ["FastAPI", "Python", "JavaScript", "MongoDB"],
    github: "https://github.com/kumarganeshmagam/weather-app",
    live: null,
    status: "live",
  },
  {
    name: "Browser-Automata",
    description:
      "Converts natural language instructions to structured JSON, then executes automated browser actions via Playwright. Direct precursor to the MCP testing tool.",
    stack: ["Python", "FastAPI", "Playwright", "Ollama"],
    github: null,
    live: null,
    status: "live",
  },
  {
    name: "lil-agents",
    description:
      "Customizable AI agents for individuals — avatar customization, response personas, sound profiles, multi-provider model support (Ollama, OpenAI, Claude, Gemini).",
    stack: ["Python", "FastAPI", "React", "TypeScript"],
    github: "https://github.com/kumarganeshmagam/lil-agents",
    live: null,
    status: "in-progress",
  },
  {
    name: "Gemma 4 Assistant",
    description:
      "Native offline AI assistant for iPhone 17 using on-device Gemma 4 inference. Offline-first, cross-platform, persona-building through interaction, model-swappable.",
    stack: ["Swift", "Core ML", "Gemma 4"],
    github: "https://github.com/kumarganeshmagam/gemma4-assistant",
    live: null,
    status: "in-progress",
  },
];

const SKILLS = [
  {
    category: "GenAI and LLM",
    items: [
      "Ollama", "RAG", "Prompt Engineering", "Agentic Workflows",
      "Tool Calling", "Multi-agent Orchestration", "Amazon Bedrock",
      "Context Window Management", "MCP Tools", "Claude Code",
      "Multi-step Reasoning", "Autonomous Task Execution",
    ],
  },
  {
    category: "Backend",
    items: [
      "Python", "Java 8+", "JavaScript", "TypeScript",
      "FastAPI", "Spring Boot", "Node.js", "Express.js",
      "REST APIs", "JWT", "OAuth2", "Microservices",
    ],
  },
  {
    category: "Cloud and DevOps",
    items: [
      "AWS Lambda", "EC2", "S3", "RDS", "CloudWatch",
      "Amazon Bedrock", "Terraform", "Docker",
      "Jenkins", "CI/CD", "GitHub Actions", "Git",
    ],
  },
  {
    category: "Automation and Testing",
    items: [
      "Playwright", "Selenium 4", "BrowserStack",
      "AI-driven Test Generation", "Natural Language to Test Execution",
      "E2E Testing", "Service Regression", "LLM Validation Frameworks",
    ],
  },
  {
    category: "Frontend and Databases",
    items: [
      "React", "Next.js 15", "Tailwind CSS", "shadcn/ui",
      "PostgreSQL", "MySQL", "MongoDB", "SQLite", "ChromaDB",
    ],
  },
];

const CERTIFICATIONS = [
  {
    name: "AWS Bedrock Training Certificate",
    issuer: "Amazon Web Services",
    status: "completed",
    year: "2025",
  },
  {
    name: "AWS AI Foundations (AIF)",
    issuer: "Amazon Web Services",
    status: "in-progress",
    year: null,
  },
  {
    name: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    status: "in-progress",
    year: null,
  },
  {
    name: "Claude AI Certifications",
    issuer: "Anthropic",
    status: "in-progress",
    year: null,
  },
];

// ─── Icons (inline SVG) ────────────────────────────────────────────────────────

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconExternal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

// ─── Components ───────────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: "1px solid #27272a",
        backgroundColor: "rgba(9, 9, 11, 0.9)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#"
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "#fafafa",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          Ganesh Magam
        </a>

        {/* Desktop nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.875rem",
                color: "#a1a1aa",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fafafa")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#a1a1aa")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://linkedin.com/in/ganeshmagam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.875rem",
              color: "#a1a1aa",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#6366f1")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a1a1aa")}
          >
            <IconLinkedIn />
          </a>
          <a
            href="https://github.com/kumarganeshmagam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.875rem",
              color: "#a1a1aa",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fafafa")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a1a1aa")}
          >
            <IconGitHub />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            color: "#a1a1aa",
            cursor: "pointer",
            padding: "4px",
          }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            borderTop: "1px solid #27272a",
            padding: "16px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            backgroundColor: "#09090b",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                fontSize: "0.95rem",
                color: "#a1a1aa",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <div style={{ display: "flex", gap: "16px", paddingTop: "8px" }}>
            <a
              href="https://linkedin.com/in/ganeshmagam"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#a1a1aa" }}
            >
              <IconLinkedIn />
            </a>
            <a
              href="https://github.com/kumarganeshmagam"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#a1a1aa" }}
            >
              <IconGitHub />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="about"
      style={{
        paddingTop: "120px",
        paddingBottom: "96px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ maxWidth: "760px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.8rem",
            color: "#6366f1",
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "20px",
            padding: "4px 12px",
            border: "1px solid rgba(99, 102, 241, 0.3)",
            borderRadius: "999px",
            backgroundColor: "rgba(99, 102, 241, 0.08)",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#4ade80",
              display: "inline-block",
            }}
          />
          Open to work · 90-day notice
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            marginBottom: "20px",
            color: "#fafafa",
          }}
        >
          Kumar Ganesh Magam
        </h1>

        <p
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            fontWeight: 500,
            color: "#6366f1",
            marginBottom: "24px",
            letterSpacing: "-0.02em",
          }}
        >
          Senior Full-Stack AI Engineer
        </p>

        <p
          style={{
            fontSize: "1.05rem",
            color: "#a1a1aa",
            lineHeight: 1.75,
            marginBottom: "16px",
            maxWidth: "680px",
          }}
        >
          5+ years building production-grade GenAI applications, agentic systems, and backend
          infrastructure at scale. Specialized in RAG pipelines, multi-agent orchestration,
          tool-calling integrations, and AI-driven browser automation.
        </p>

        <p
          style={{
            fontSize: "1.05rem",
            color: "#a1a1aa",
            lineHeight: 1.75,
            marginBottom: "40px",
            maxWidth: "680px",
          }}
        >
          At ValueLabs (Hyderabad), working on Shutterfly and Snapfish — US-based e-commerce
          personalization platforms with Walgreens, Walmart, CVS, Amazon, and Costco integrations.
          Hands-on with Ollama, FastAPI, Python, Playwright, and Amazon Bedrock.
        </p>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          {[
            { value: "5+", label: "Years experience" },
            { value: "8", label: "Projects shipped" },
            { value: "42", label: "Engineers trained" },
            { value: "3h → 20min", label: "Deployment time" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#fafafa",
                  letterSpacing: "-0.03em",
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#71717a" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <a
            href="mailto:kumarganeshmagam@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              backgroundColor: "#6366f1",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: 500,
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#4f46e5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#6366f1")
            }
          >
            <IconEmail />
            Get in touch
          </a>
          <a
            href="https://github.com/kumarganeshmagam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              backgroundColor: "transparent",
              color: "#fafafa",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: 500,
              border: "1px solid #3f3f46",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "#6366f1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "#3f3f46")
            }
          >
            <IconGitHub />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ganeshmagam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              backgroundColor: "transparent",
              color: "#fafafa",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: 500,
              border: "1px solid #3f3f46",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "#0077b5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "#3f3f46")
            }
          >
            <IconLinkedIn />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      style={{
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <SectionLabel>Experience</SectionLabel>
      <h2 style={sectionHeading}>
        ValueLabs · 2019 – Present
      </h2>
      <p style={{ color: "#71717a", fontSize: "0.9rem", marginBottom: "48px", marginTop: "8px" }}>
        Hyderabad, India · Shutterfly, Snapfish, Walgreens, Walmart, CVS, Amazon, Costco integrations
      </p>

      <div style={{ position: "relative" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute",
            left: "0",
            top: "0",
            bottom: "0",
            width: "1px",
            backgroundColor: "#27272a",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {EXPERIENCES.map((exp, i) => (
            <div
              key={i}
              style={{
                paddingLeft: "32px",
                position: "relative",
              }}
            >
              {/* Dot */}
              <div
                style={{
                  position: "absolute",
                  left: "-4px",
                  top: "6px",
                  width: "9px",
                  height: "9px",
                  borderRadius: "50%",
                  backgroundColor: i === 0 ? "#6366f1" : "#3f3f46",
                  border: i === 0 ? "2px solid #6366f1" : "2px solid #3f3f46",
                  boxShadow: i === 0 ? "0 0 8px rgba(99, 102, 241, 0.5)" : "none",
                }}
              />

              <div style={{ marginBottom: "4px" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#6366f1",
                    fontWeight: 500,
                    letterSpacing: "0.03em",
                  }}
                >
                  {exp.period}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  color: "#fafafa",
                  marginBottom: "2px",
                  letterSpacing: "-0.02em",
                }}
              >
                {exp.title}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#71717a",
                  marginBottom: "12px",
                }}
              >
                {exp.subtitle}
              </p>

              <ul style={{ listStyle: "none", padding: 0, marginBottom: "14px" }}>
                {exp.bullets.map((b, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: "0.9rem",
                      color: "#a1a1aa",
                      lineHeight: 1.65,
                      paddingLeft: "16px",
                      position: "relative",
                      marginBottom: "6px",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "8px",
                        width: "5px",
                        height: "1px",
                        backgroundColor: "#3f3f46",
                      }}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: "0.72rem",
                      color: "#71717a",
                      backgroundColor: "#18181b",
                      border: "1px solid #27272a",
                      borderRadius: "4px",
                      padding: "2px 8px",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      style={{
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <SectionLabel>Projects</SectionLabel>
      <h2 style={sectionHeading}>Built and shipped</h2>
      <p
        style={{
          color: "#71717a",
          fontSize: "0.9rem",
          marginBottom: "48px",
          marginTop: "8px",
        }}
      >
        Personal and open-source projects outside of work
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            style={{
              backgroundColor: "#111111",
              border: "1px solid #27272a",
              borderRadius: "12px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              transition: "border-color 0.2s",
              position: "relative",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "#3f3f46")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "#27272a")
            }
          >
            {project.status === "in-progress" && (
              <span
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  fontSize: "0.65rem",
                  color: "#fbbf24",
                  backgroundColor: "rgba(251, 191, 36, 0.1)",
                  border: "1px solid rgba(251, 191, 36, 0.2)",
                  borderRadius: "999px",
                  padding: "2px 8px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                In development
              </span>
            )}

            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "#fafafa",
                letterSpacing: "-0.02em",
              }}
            >
              {project.name}
            </h3>

            <p
              style={{
                fontSize: "0.875rem",
                color: "#a1a1aa",
                lineHeight: 1.65,
                flex: 1,
              }}
            >
              {project.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: "0.7rem",
                    color: "#71717a",
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "4px",
                    padding: "2px 7px",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "0.8rem",
                    color: "#6366f1",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#818cf8")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#6366f1")
                  }
                >
                  <IconGitHub />
                  Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "0.8rem",
                    color: "#4ade80",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#86efac")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#4ade80")
                  }
                >
                  <IconExternal />
                  Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      style={{
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
        borderTop: "1px solid #18181b",
      }}
    >
      <SectionLabel>Skills</SectionLabel>
      <h2 style={sectionHeading}>Technical stack</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
          marginTop: "40px",
        }}
      >
        {SKILLS.map((group) => (
          <div
            key={group.category}
            style={{
              backgroundColor: "#111111",
              border: "1px solid #27272a",
              borderRadius: "10px",
              padding: "20px 24px",
            }}
          >
            <h3
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "#6366f1",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              {group.category}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {group.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "0.78rem",
                    color: "#a1a1aa",
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "4px",
                    padding: "3px 9px",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section
      style={{
        paddingTop: "64px",
        paddingBottom: "64px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <SectionLabel>Certifications</SectionLabel>
      <h2 style={sectionHeading}>Learning and credentials</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "16px",
          marginTop: "32px",
        }}
      >
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.name}
            style={{
              backgroundColor: "#111111",
              border: "1px solid #27272a",
              borderRadius: "10px",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h3
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "#fafafa",
                  letterSpacing: "-0.01em",
                  flex: 1,
                  paddingRight: "8px",
                }}
              >
                {cert.name}
              </h3>
              <span
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  ...(cert.status === "completed"
                    ? {
                        color: "#4ade80",
                        backgroundColor: "rgba(74, 222, 128, 0.1)",
                        border: "1px solid rgba(74, 222, 128, 0.2)",
                      }
                    : {
                        color: "#fbbf24",
                        backgroundColor: "rgba(251, 191, 36, 0.1)",
                        border: "1px solid rgba(251, 191, 36, 0.2)",
                      }),
                }}
              >
                {cert.status === "completed" ? "Completed" : "In Progress"}
              </span>
            </div>
            <p style={{ fontSize: "0.8rem", color: "#71717a" }}>
              {cert.issuer}
              {cert.year && ` · ${cert.year}`}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      style={{
        paddingTop: "32px",
        paddingBottom: "64px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          backgroundColor: "#111111",
          border: "1px solid #27272a",
          borderRadius: "10px",
          padding: "20px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <p style={{ fontSize: "0.75rem", color: "#6366f1", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "4px" }}>Education</p>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "#fafafa" }}>
            B.Tech — Computer Science and Engineering
          </h3>
          <p style={{ fontSize: "0.8rem", color: "#71717a", marginTop: "2px" }}>
            QIS College of Engineering & Technology · 2016 – 2020
          </p>
        </div>
        <div
          style={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#fafafa",
            letterSpacing: "-0.02em",
          }}
        >
          8.9
          <span style={{ fontSize: "0.75rem", color: "#71717a", fontWeight: 400, letterSpacing: 0 }}> / 10 CGPA</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      style={{
        borderTop: "1px solid #18181b",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <SectionLabel>Contact</SectionLabel>
      <h2
        style={{
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          fontWeight: 700,
          letterSpacing: "-0.04em",
          color: "#fafafa",
          marginBottom: "16px",
        }}
      >
        Let&apos;s work together
      </h2>
      <p
        style={{
          fontSize: "1rem",
          color: "#71717a",
          marginBottom: "40px",
          maxWidth: "500px",
          margin: "0 auto 40px",
          lineHeight: 1.7,
        }}
      >
        Open to Senior AI Engineer, GenAI Engineer, Full-Stack, Backend, and
        Automation Lead roles. 90-day notice period. Based in Hyderabad — remote
        and hybrid welcome.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <a
          href="mailto:kumarganeshmagam@gmail.com"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            backgroundColor: "#6366f1",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "0.9rem",
            fontWeight: 500,
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#4f46e5")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#6366f1")
          }
        >
          <IconEmail />
          kumarganeshmagam@gmail.com
        </a>
        <a
          href="https://linkedin.com/in/ganeshmagam"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            backgroundColor: "transparent",
            color: "#fafafa",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "0.9rem",
            fontWeight: 500,
            border: "1px solid #3f3f46",
            transition: "border-color 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.borderColor = "#0077b5")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = "#3f3f46")
          }
        >
          <IconLinkedIn />
          LinkedIn
        </a>
        <a
          href="https://github.com/kumarganeshmagam"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            backgroundColor: "transparent",
            color: "#fafafa",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "0.9rem",
            fontWeight: 500,
            border: "1px solid #3f3f46",
            transition: "border-color 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.borderColor = "#6366f1")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = "#3f3f46")
          }
        >
          <IconGitHub />
          GitHub
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #18181b",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "0.8rem", color: "#3f3f46" }}>
        Kumar Ganesh Magam · Hyderabad, India · {new Date().getFullYear()}
      </p>
    </footer>
  );
}

// ─── Shared styles ─────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: "0.72rem",
        fontWeight: 600,
        color: "#6366f1",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: "8px",
      }}
    >
      {children}
    </p>
  );
}

const sectionHeading: React.CSSProperties = {
  fontSize: "clamp(1.4rem, 3vw, 2rem)",
  fontWeight: 700,
  letterSpacing: "-0.04em",
  color: "#fafafa",
};

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
      <Nav />
      <main>
        <Hero />
        <div style={{ borderTop: "1px solid #18181b" }}>
          <Experience />
        </div>
        <div style={{ borderTop: "1px solid #18181b" }}>
          <Projects />
        </div>
        <Skills />
        <div style={{ borderTop: "1px solid #18181b" }}>
          <Certifications />
          <Education />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
