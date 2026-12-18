import { renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    title: "Daniel Tomé",
    summary:
      "Software engineer from Spain. Building backend systems, exploring Web3, and developing agentic AI solutions.",
  });
}
