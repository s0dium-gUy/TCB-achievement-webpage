import type { Category } from "@/lib/achievements/data";

export type CategoryMeta = {
  label: Category;
  shortLabel: string;
  bgVar: string;
  fgVar: string;
  threeColor: number;
};

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Hackathon: {
    label: "Hackathon",
    shortLabel: "Hackathon",
    bgVar: "var(--cat-hackathon-bg)",
    fgVar: "var(--cat-hackathon-fg)",
    threeColor: 0x087f73,
  },
  Competition: {
    label: "Competition",
    shortLabel: "Compete",
    bgVar: "var(--cat-competition-bg)",
    fgVar: "var(--cat-competition-fg)",
    threeColor: 0x20c7bd,
  },
  Placement: {
    label: "Placement",
    shortLabel: "Placement",
    bgVar: "var(--cat-placement-bg)",
    fgVar: "var(--cat-placement-fg)",
    threeColor: 0x169c92,
  },
  "Event podium": {
    label: "Event podium",
    shortLabel: "Podium",
    bgVar: "var(--cat-event-bg)",
    fgVar: "var(--cat-event-fg)",
    threeColor: 0x146d68,
  },
  Other: {
    label: "Other",
    shortLabel: "Other",
    bgVar: "var(--cat-other-bg)",
    fgVar: "var(--cat-other-fg)",
    threeColor: 0x24504f,
  },
};

export function getInitials(name: string): string {
  const parts = name
    .replace(/\./g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
