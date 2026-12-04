import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";

function safeUrl(url: string) {
  if (url.startsWith("/") && !url.startsWith("//") && !url.includes("\\")) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return url;
    }
  } catch {
    // Drop javascript: and other schemes.
  }
  return "";
}

export function MathContent({
  markdown,
  className,
  paragraphClassName,
  inline = false,
}: {
  markdown: string;
  className?: string;
  paragraphClassName?: string;
  inline?: boolean;
}) {
  if (!markdown.trim()) return null;

  const Tag = inline ? "span" : "div";

  return (
    <Tag className={["math-copy", inline ? "math-copy-inline" : "", className].filter(Boolean).join(" ")}>
      <ReactMarkdown
        skipHtml
        urlTransform={safeUrl}
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: "ignore" }]]}
        components={{
          p: inline
            ? ({ children }) => <span>{children}</span>
            : ({ children }) => <p className={paragraphClassName}>{children}</p>,
          table: ({ children }) => (
            <div className="math-table-scroll">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </Tag>
  );
}
