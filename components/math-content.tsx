import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";
import {
  extractMath,
  injectMathTokens,
  renderTex,
  slotIdFromProps,
  type MathSlot,
} from "@/lib/markdown-math";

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

function rehypeMathSlots() {
  return (tree: unknown) => {
    injectMathTokens(tree);
  };
}

function MathSlotView({ slots, id }: { slots: MathSlot[]; id: string }) {
  const slot = slots[Number(id)];
  if (!slot) return null;
  return <span dangerouslySetInnerHTML={{ __html: renderTex(slot.tex, slot.display) }} />;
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

  const { text, slots } = extractMath(markdown);
  const Tag = inline ? "span" : "div";

  return (
    <Tag className={["math-copy", inline ? "math-copy-inline" : "", className].filter(Boolean).join(" ")}>
      <ReactMarkdown
        skipHtml
        urlTransform={safeUrl}
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeMathSlots]}
        components={{
          p: inline
            ? ({ children }) => <span>{children}</span>
            : ({ children }) => <p className={paragraphClassName}>{children}</p>,
          span: (props) => {
            const id = slotIdFromProps(props as unknown as Record<string, unknown>);
            if (id !== undefined) return <MathSlotView slots={slots} id={id} />;
            const { children, node: _node, ...rest } = props;
            return <span {...rest}>{children}</span>;
          },
          table: ({ children }) => (
            <div className="math-table-scroll">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </Tag>
  );
}
