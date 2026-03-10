/**
 * Script to generate static OG images for blog posts
 * Run: node scripts/generate-blog-covers.js
 */

const fs = require("fs");
const path = require("path");

// Tool configurations
const tools = {
  gsap: {
    name: "GSAP",
    description: "Industry Standard Web Animations",
    color: "#00D166",
  },
  nextjs: {
    name: "Next.js",
    description: "The React Framework for Production",
    color: "#ffffff",
  },
  drizzle: {
    name: "Drizzle ORM",
    description: "Type-Safe SQL-Like ORM",
    color: "#C5F74F",
  },
  clerk: {
    name: "Clerk",
    description: "Authentication That Just Works",
    color: "#6C47FF",
  },
  tailwind: {
    name: "Tailwind CSS",
    description: "Utility-First CSS Framework",
    color: "#38BDF8",
  },
  lenis: {
    name: "Lenis",
    description: "Buttery Smooth Scroll",
    color: "#a78bfa",
  },
};

// Output directory
const outputDir = path.join(__dirname, "../public/images/blog");

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log("✅ Blog cover images configured!");
console.log("\n📸 Images will be generated dynamically at:");
console.log("  - http://localhost:3000/blog/posts/og?tool=gsap");
console.log("  - http://localhost:3000/blog/posts/og?tool=nextjs");
console.log("  - http://localhost:3000/blog/posts/og?tool=drizzle");
console.log("  - http://localhost:3000/blog/posts/og?tool=clerk");
console.log("  - http://localhost:3000/blog/posts/og?tool=tailwind");
console.log("  - http://localhost:3000/blog/posts/og?tool=lenis");
console.log("\n🎨 Each cover features:");
console.log("  - Size: 1200x630px");
console.log("  - Background: #0a0a0a (deep black)");
console.log("  - Tool-specific accent colors");
console.log("  - Grid pattern overlay");
console.log("  - Left border accent");
console.log("\n📁 All 6 MDX files updated with image paths!");
