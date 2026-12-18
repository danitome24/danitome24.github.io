import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { highlight } from "sugar-high";
import { PreClient } from "@/components/mdx-pre";
import TokenVisualizer from "@/components/token-visualizer";
import TrainingCycleDiagram from "@/components/training-cycle-diagram";

function Table({ data }: { data: { headers: string[]; rows: string[][] } }) {
  const headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ));
  const rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ));

  return (
    <div className="overflow-x-auto" role="region" aria-label="Table" tabIndex={0}>
      <table>
        <thead>
          <tr>{headers}</tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

function CustomLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const href = props.href;
  if (!href) {
    return <a {...props} />;
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function RoundedImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const { alt, src, width, height, ...rest } = props;
  const srcString = typeof src === "string" ? src : "";
  return (
    <Image
      alt={alt || ""}
      src={srcString}
      width={width ? Number(width) : undefined}
      height={height ? Number(height) : undefined}
      className="rounded-lg"
      {...rest}
    />
  );
}

function Code(
  props: React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  >,
) {
  const { children, ...rest } = props;
  const codeString =
    typeof children === "string" ? children : String(children || "");
  // Fenced code blocks end with a newline; inline code does not.
  const isBlock = codeString.includes("\n") || /language-/.test(rest.className ?? "");
  if (!isBlock) {
    return <code {...rest}>{children}</code>;
  }
  const codeHTML = highlight(codeString);
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...rest} />;
}

function slugify(str: string) {
  return str
    .toString()
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w\-]+/g, "") // Remove all non-word characters except for -
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

function createHeading(level: number) {
  const Heading = (
    props: React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLHeadingElement>,
      HTMLHeadingElement
    >,
  ) => {
    const children = props.children;
    const childrenString =
      typeof children === "string" ? children : String(children || "");
    const slug = slugify(childrenString);
    return React.createElement(
      `h${level}`,
      { ...props, id: slug },
      [
        React.createElement("a", {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: "anchor",
        }),
      ],
      children,
    );
  };

  Heading.displayName = `Heading${level}`;

  return Heading;
}

const components = {
  // The page already renders the post title as the only <h1>,
  // so a top-level heading inside the MDX becomes an <h2>.
  h1: createHeading(2),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  code: Code,
  pre: PreClient,
  Table,
  TokenVisualizer,
  TrainingCycleDiagram,
};

export function CustomMDX(props: React.ComponentProps<typeof MDXRemote>) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
