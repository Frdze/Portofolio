// This is your "panel folder" - add projects here and they auto-layout!
// Each project will be automatically displayed in the portfolio grid

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "design" | "development" | "illustration" | "photography" | "3d" | "other";
  image: string;
  tags: string[];
  link?: string;
  featured?: boolean;
  size?: "small" | "medium" | "large"; // Controls grid size
}

// Add your projects here - they'll auto-layout in the grid!
export const projects: Project[] = [
  {
    id: "1",
    title: "Nebula Dashboard",
    description: "A futuristic analytics dashboard with real-time data visualization",
    category: "design",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["UI/UX", "Dashboard", "Dark Mode"],
    featured: true,
    size: "large",
  },
  {
    id: "2",
    title: "Abstract Forms",
    description: "Exploration of geometric shapes and gradients",
    category: "illustration",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    tags: ["Abstract", "Shapes", "Colorful"],
    size: "medium",
  },
  {
    id: "3",
    title: "E-Commerce Redesign",
    description: "Complete overhaul of a fashion brand's online presence",
    category: "development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["React", "E-Commerce", "Animation"],
    size: "small",
  },
  {
    id: "4",
    title: "Organic Textures",
    description: "Natural patterns and organic compositions",
    category: "photography",
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80",
    tags: ["Nature", "Macro", "Texture"],
    size: "medium",
  },
  {
    id: "5",
    title: "Brand Identity",
    description: "Complete brand system for a tech startup",
    category: "design",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    tags: ["Branding", "Logo", "Guidelines"],
    featured: true,
    size: "large",
  },
  {
    id: "6",
    title: "3D Product Render",
    description: "Photorealistic product visualization",
    category: "3d",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    tags: ["Blender", "Product", "Render"],
    size: "small",
  },
  {
    id: "7",
    title: "Mobile App Concept",
    description: "Fitness tracking app with gamification",
    category: "design",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    tags: ["Mobile", "App", "Fitness"],
    size: "medium",
  },
  {
    id: "8",
    title: "Digital Portrait",
    description: "Stylized digital illustration series",
    category: "illustration",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80",
    tags: ["Portrait", "Digital Art", "Style"],
    size: "small",
  },
];

// Helper to get projects by category
export const getProjectsByCategory = (category: string) => {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
};

// Get all unique categories
export const categories = ["all", ...new Set(projects.map((p) => p.category))] as const;
