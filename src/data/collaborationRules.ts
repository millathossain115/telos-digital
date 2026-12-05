import type { CollaborationRule } from "@/types/process";

export const collaborationRules: CollaborationRule[] = [
  {
    "id": "direct-engineer-access",
    "title": "Direct Engineer Access",
    "desc": "Direct access to senior developers. Zero account managers playing telephone.",
    "icon": "zap"
  },
  {
    "id": "live-staging-previews",
    "title": "Live Staging Previews",
    "desc": "Every pull request auto-deploys a live preview link you can test instantly.",
    "icon": "gitBranch"
  },
  {
    "id": "day-one-ip-ownership",
    "title": "Day-One IP Ownership",
    "desc": "100% ownership of repos, Figma assets, and schemas from day one.",
    "icon": "shieldCheck"
  }
];
