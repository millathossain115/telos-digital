import type { AboutData } from "@/types/about";

export const aboutData: AboutData = {
  "standards": [
    {
      "id": "model",
      "label": "Engineering Model",
      "value": "Senior Staff Only",
      "detail": "Zero outsourced or junior labor"
    },
    {
      "id": "cadence",
      "label": "Delivery Cadence",
      "value": "14-Day Sprints",
      "detail": "Continuous working staging deploys"
    },
    {
      "id": "ip",
      "label": "IP Protection",
      "value": "100% Day-One",
      "detail": "Full legal copyright & repo handover"
    },
    {
      "id": "coverage",
      "label": "Global Coverage",
      "value": "EST · CET · GMT+6",
      "detail": "Synchronous + async overlap"
    }
  ],
  "principles": [
    {
      "number": "01",
      "title": "Zero Junior Outsourcing",
      "tagline": "Staff-Level Pedigree",
      "description": "No junior delegates or bait-and-switch staffing. Every commit and architectural design is produced directly by senior staff engineers.",
      "icon": "terminal"
    },
    {
      "number": "02",
      "title": "Deterministic Type Safety",
      "tagline": "Zero-Assumption Codebases",
      "description": "Strict end-to-end TypeScript, runtime Zod validation, and automated Playwright test suites guarantee rock-solid runtime execution.",
      "icon": "code2"
    },
    {
      "number": "03",
      "title": "100% Unconditional IP Ownership",
      "tagline": "Day-One Asset Transfer",
      "description": "You own every commit, cloud infrastructure script, and database migration the instant it lands. Zero proprietary licensing traps.",
      "icon": "lock"
    },
    {
      "number": "04",
      "title": "High Signal, Low Noise",
      "tagline": "Async-First Operating Model",
      "description": "No endless status calls. We communicate through async Loom walkthroughs, live staging branch previews, and direct Slack access.",
      "icon": "gitCommit"
    }
  ],
  "quote": {
    "badge": "Founding Perspective",
    "text": "We don’t believe in massive headcount bloat or account executives acting as telephone games between founders and engineers. When you partner with us, you speak directly with the people architecting your databases, designing your interfaces, and pushing to production.",
    "author": "Engineering Leadership",
    "role": "Telos Digital Architecture Group"
  },
  "comparisonRows": [
    {
      "criterion": "Engineering Roster",
      "traditional": "Senior pitch team, outsourced junior execution",
      "telos": "100% senior staff architects & principal leads"
    },
    {
      "criterion": "Codebase & IP Ownership",
      "traditional": "Held until final payment; proprietary lock-in",
      "telos": "Day-one unconditional copyright & repo commit rights"
    },
    {
      "criterion": "Delivery Architecture",
      "traditional": "Bloated 6-month waterfall with endless status calls",
      "telos": "14-day production sprints with live staging branches"
    },
    {
      "criterion": "Quality Verification",
      "traditional": "Manual sanity checks before demo",
      "telos": "Strict TypeScript, automated CI/CD, and Playwright suites"
    }
  ]
};
