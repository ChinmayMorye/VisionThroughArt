import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "branding",
    title: "Branding & Identity Design",
    description:
      "Crafting memorable brand identities that tell your story — logos, color systems, typography, and brand guidelines that make you unforgettable.",
    icon: "Layers",
    gradient: "from-coral-400 to-coral-600",
    items: ["Logos", "Brand Systems", "Typography", "Color Palettes", "Brand Guidelines"],
  },
  {
    id: "illustration",
    title: "Illustration",
    description:
      "Custom illustrations that breathe life into your brand — from editorial artwork to character design, digital and traditional styles.",
    icon: "PenTool",
    gradient: "from-cyan-400 to-cyan-600",
    items: ["Minimal", "Retro", "Gen-Z", "Stylized"],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Clean, bold, and purposeful graphic design across print and digital — posters, brochures, presentations, and everything in between.",
    icon: "Palette",
    gradient: "from-purple-400 to-purple-600",
    items: ["Posters", "Flyers", "Social Posts", "Infographics", "Layouts"],
  },
  {
    id: "ad-campaigns",
    title: "Ad Campaign Design",
    description:
      "Scroll-stopping campaign visuals that convert — from concept development to final creatives for digital and offline media.",
    icon: "Megaphone",
    gradient: "from-amber-400 to-orange-500",
    items: ["Concept Campaigns", "Marketing Visuals", "Creative Storytelling"],
  },
  {
    id: "social-media",
    title: "Social Media Design",
    description:
      "Cohesive, on-brand social media content that builds communities — Reels covers, carousels, stories, and feed aesthetics.",
    icon: "Share2",
    gradient: "from-pink-400 to-rose-500",
    items: ["Instagram Posts", "Carousel", "Stories", "Reel Concepts"],
  },
  {
    id: "packaging",
    title: "Packaging Design",
    description:
      "Packaging that stands out on shelves and in unboxings — structural thinking meets beautiful surface design.",
    icon: "Package",
    gradient: "from-emerald-400 to-teal-500",
    items: ["Labels", "Boxes", "Product Identity"],
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    description:
      "Big-picture creative thinking for campaigns, brand evolutions, and launches — translating strategy into visual magic.",
    icon: "Compass",
    gradient: "from-indigo-400 to-violet-500",
    items: ["Art Direction", "Photography", "Video Shoots", "Campaign Concepts"],
  },
];
