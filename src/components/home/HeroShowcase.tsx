"use client";

import { AdminScene } from "@/components/home/hero-scenes/AdminScene";
import { CrmScene } from "@/components/home/hero-scenes/CrmScene";
import { ErpScene } from "@/components/home/hero-scenes/ErpScene";
import { WebsiteScene } from "@/components/home/hero-scenes/WebsiteScene";

export type HeroSlideId = "erp" | "crm" | "admin" | "website";

export function HeroShowcase({ slideId }: { slideId: HeroSlideId }) {
  switch (slideId) {
    case "erp":
      return <ErpScene />;
    case "crm":
      return <CrmScene />;
    case "admin":
      return <AdminScene />;
    case "website":
      return <WebsiteScene />;
  }
}
