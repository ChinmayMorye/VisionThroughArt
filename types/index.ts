export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  fullDescription: string;
  image: string;
  images: string[];
  tools: string[];
  client: string;
  year: number;
  featured: boolean;
  color: string;
}

export type ProjectCategory =
  | "All"
  | "Branding"
  | "Illustration"
  | "Packaging Design"
  | "Social Media Ads"
  | "Web Banners"
  | "YouTube Thumbnails"
  | "Print Design"
  | "Ad Campaigns";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  items?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
}

export interface Tool {
  id: string;
  name: string;
  category: "Design" | "Motion" | "3D" | "Productivity" | "AI";
  color: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface ApiResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface WhyMeCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}
