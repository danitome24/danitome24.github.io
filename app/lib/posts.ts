import fs from "fs";
import path from "path";
import { getMDXData } from "@/lib/mdx";
import { Post } from "@/lib/types";
import { isDevelopment } from "@/lib/environment";

/**
 * Sorts posts by publication date in descending order (newest first).
 */
function sortByPublicationDate(posts: Post[]): Post[] {
  return posts.sort((a, b) => {
    const dateA = new Date(a.metadata.publishedAt).getTime();
    const dateB = new Date(b.metadata.publishedAt).getTime();
    return dateB - dateA;
  });
}

/**
 * Whether a post's publication date has arrived. Dates without a time are
 * read as midnight UTC, so a post goes live on the first build of its day.
 */
function isPublished(post: Post): boolean {
  return new Date(post.metadata.publishedAt).getTime() <= Date.now();
}

/**
 * Retrieves blog posts sorted by publication date (newest first).
 * Posts dated in the future stay hidden until their date, except in development.
 */
export function getBlogPosts(): Post[] {
  const postsDir = path.join(process.cwd(), "app", "blog", "posts");
  if (!fs.existsSync(postsDir)) {
    return [];
  }
  const posts = getMDXData(postsDir);
  const visible = isDevelopment() ? posts : posts.filter(isPublished);
  return sortByPublicationDate(visible);
}

/**
 * Retrieves all draft posts sorted by publication date (newest first).
 */
export function getDraftPosts(): Post[] {
  const draftsDir = path.join(process.cwd(), "app", "drafts", "posts");
  if (!fs.existsSync(draftsDir)) {
    return [];
  }
  return sortByPublicationDate(getMDXData(draftsDir));
}
