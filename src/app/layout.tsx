import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumar Ganesh Magam — Senior Full-Stack AI Engineer",
  description:
    "Senior Full-Stack AI Engineer with 5+ years of experience building production-grade GenAI applications, agentic systems, and automation platforms. Based in Hyderabad, India.",
  keywords: [
    "AI Engineer",
    "GenAI Engineer",
    "Full Stack Engineer",
    "Backend Engineer",
    "Playwright",
    "FastAPI",
    "Python",
    "Java",
    "RAG",
    "Agentic AI",
    "LLM",
    "Amazon Bedrock",
    "Hyderabad",
  ],
  authors: [{ name: "Kumar Ganesh Magam" }],
  openGraph: {
    title: "Kumar Ganesh Magam — Senior Full-Stack AI Engineer",
    description:
      "Building production-grade GenAI applications, agentic systems, and automation platforms.",
    type: "website",
    url: "https://kumarganeshmagam.github.io/portfolio/",
  },
  metadataBase: new URL("https://kumarganeshmagam.github.io"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
