import { Tool } from "@/types";

export const toolkit: Tool[] = [
  // Design
  { id: "photoshop", name: "Photoshop", category: "Design", color: "#31A8FF", icon: "Ps" },
  { id: "illustrator", name: "Illustrator", category: "Design", color: "#FF9A00", icon: "Ai" },
  { id: "figma", name: "Figma", category: "Design", color: "#F24E1E", icon: "Fg" },
  { id: "procreate", name: "Procreate", category: "Design", color: "#6E6E6E", icon: "Pc" },
  { id: "canva", name: "Canva", category: "Design", color: "#00C4CC", icon: "Cv" },
  { id: "lightroom", name: "Lightroom", category: "Design", color: "#31A8FF", icon: "Lr" },

  // Motion
  { id: "aftereffects", name: "After Effects", category: "Motion", color: "#9999FF", icon: "Ae" },
  { id: "premiere", name: "Premiere Pro", category: "Motion", color: "#9999FF", icon: "Pr" },

  // 3D
  { id: "maya", name: "Autodesk Maya", category: "3D", color: "#1DAAD3", icon: "My" },

  // AI
  { id: "chatgpt", name: "ChatGPT", category: "AI", color: "#10A37F", icon: "Gp" },
  { id: "claude", name: "Claude", category: "AI", color: "#DA7756", icon: "Cl" },
  { id: "gemini", name: "Gemini", category: "AI", color: "#4285F4", icon: "Gm" },
  { id: "firefly", name: "Adobe Firefly", category: "AI", color: "#FF4F00", icon: "Ff" },
  { id: "freepik", name: "Freepik AI", category: "AI", color: "#1273EB", icon: "Fp" },
];

export const toolCategories = ["Design", "Motion", "3D", "AI"] as const;
