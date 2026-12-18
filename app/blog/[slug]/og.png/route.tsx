import { getBlogPosts } from "@/lib/posts";
import { renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = getBlogPosts().find((p) => p.slug === slug);
  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  const { series, seriesPart, category, title, summary } = post.metadata;
  const eyebrow = series
    ? `${series}${seriesPart ? ` #${seriesPart}` : ""}`
    : category;

  return renderOgImage({ eyebrow, title, summary });
}
