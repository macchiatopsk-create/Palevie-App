/** One entry per creator page at /with/<slug>. How to add one: docs/creator-pages.md */
import type { Creator } from "@/lib/creators";

export const CREATORS: Creator[] = [
  {
    // Invented example. The products are real; the person and notes are not.
    slug: "demo",
    name: "Pixie Placeholder",
    intro: "A made-up creator, here to show what your page could look like.",
    accent: "#B36B8C",
    active: true,
    demo: true,
    picks: [
      { id: "butter-gloss", title: "Butter Gloss", brand: "NYX", category: "Lip gloss", moods: ["soft", "warm"],
        note: "Example note: say in your own words why you reach for this one.",
        url: "https://www.nyxcosmetics.com/lip/lip-gloss/butter-gloss-non-sticky-lip-gloss/800897255466.html", networkLabel: "NYX" },
      { id: "lifter-gloss", title: "Lifter Gloss", brand: "Maybelline", category: "Lip gloss", moods: ["bright", "cool"],
        note: "Example note: mention the shade you wear and when you wear it.",
        url: "https://www.maybelline.com/lip-makeup/lip-gloss/lifter-gloss-lip-gloss-makeup-with-hyaluronic-acid", networkLabel: "Maybelline" },
      { id: "liquid-blush", title: "Soft Pinch Liquid Blush", brand: "Rare Beauty", category: "Blush", moods: ["soft", "bright", "cool"],
        note: "Example note: a tip on how you apply it fits well here.",
        url: "https://www.rarebeauty.com/products/soft-pinch-liquid-blush", networkLabel: "Rare Beauty" },
      { id: "bite-size-eyeshadow", title: "Bite-Size Eyeshadow", brand: "e.l.f.", category: "Eyeshadow", moods: ["deep", "warm"],
        note: "Example note: name the look you build with this palette.",
        url: "https://www.elfcosmetics.com/products/bite-size-eyeshadow/", networkLabel: "e.l.f." },
      { id: "glow-lip-oil", title: "Glow Reviver Lip Oil", brand: "e.l.f.", category: "Lip oil", moods: ["deep", "soft"],
        note: "Example note: keep it short, honest and yours.",
        url: "https://www.elfcosmetics.com/products/glow-reviver-lip-oil/", networkLabel: "e.l.f." },
    ],
  },
];
