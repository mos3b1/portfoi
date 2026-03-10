import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const toolKey = searchParams.get("tool") || "gsap";
  const tool = tools[toolKey as keyof typeof tools] || tools.gsap;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        {/* Grid pattern background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Left border accent */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "4px",
            backgroundColor: tool.color,
          }}
        />

        {/* Top left label */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 60,
            fontSize: 16,
            fontWeight: 600,
            color: "#666666",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Tools I Use
        </div>

        {/* Main content container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {/* Tool name */}
          <div
            style={{
              fontSize: 120,
              fontWeight: 900,
              color: tool.color,
              lineHeight: 1,
              textAlign: "center",
              letterSpacing: "-0.02em",
            }}
          >
            {tool.name}
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: "#888888",
              textAlign: "center",
              letterSpacing: "0.05em",
            }}
          >
            {tool.description}
          </div>
        </div>

        {/* Bottom right domain */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 60,
            fontSize: 18,
            fontWeight: 500,
            color: "#555555",
          }}
        >
          moussaab.dev
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
