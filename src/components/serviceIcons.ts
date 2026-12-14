import { FileCheck2, Scale, Ship, type LucideIcon } from "lucide-react";
import type { ServiceSlug } from "@/content/services";

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  "customs-clearance": FileCheck2,
  "trade-legal-consulting": Scale,
  "freight-logistics": Ship,
};
