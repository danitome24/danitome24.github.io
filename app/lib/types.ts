export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  category: string;
  image?: string;
  series?: string;
  seriesPart?: string;
  /** BCP 47 language of the post content. Defaults to "es". */
  lang?: string;
};

export type Post = {
  metadata: Metadata;
  slug: string;
  content: string;
  readingTime: number;
};
