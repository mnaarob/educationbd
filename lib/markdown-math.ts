import katex from "katex";

export type MathSlot = { tex: string; display: boolean };

const TOKEN_PREFIX = "%%EDUBDMATH";
const TOKEN_SUFFIX = "%%";

export function mathToken(index: number): string {
  return `${TOKEN_PREFIX}${index}${TOKEN_SUFFIX}`;
}

const TOKEN_RE = /%%EDUBDMATH(\d+)%%/g;

export function extractMath(markdown: string): { text: string; slots: MathSlot[] } {
  const slots: MathSlot[] = [];
  const text = markdown.replace(
    /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g,
    (full, block: string | undefined, inline: string | undefined) => {
      const display = block !== undefined;
      const tex = (display ? block : inline)?.trim() ?? "";
      if (!tex) return full;
      const index = slots.length;
      slots.push({ tex, display });
      return mathToken(index);
    },
  );
  return { text, slots };
}

export function renderTex(tex: string, display: boolean): string {
  try {
    return katex.renderToString(tex, {
      throwOnError: false,
      displayMode: display,
      strict: "ignore",
      output: "html",
      trust: false,
    });
  } catch {
    return tex;
  }
}

type HastNode = {
  type?: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function splitText(value: string): HastNode[] {
  const nodes: HastNode[] = [];
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN_RE.exec(value))) {
    if (match.index > last) {
      nodes.push({ type: "text", value: value.slice(last, match.index) });
    }
    nodes.push({
      type: "element",
      tagName: "span",
      properties: {
        className: [`edubd-math-${match[1]}`],
        dataEdubdMath: match[1],
      },
      children: [],
    });
    last = match.index + match[0].length;
  }
  if (last < value.length) {
    nodes.push({ type: "text", value: value.slice(last) });
  }
  return nodes.length ? nodes : [{ type: "text", value }];
}

export function injectMathTokens(tree: unknown): void {
  if (!tree || typeof tree !== "object") return;
  const node = tree as HastNode;
  const children = node.children;
  if (!children) return;
  const next: HastNode[] = [];
  for (const child of children) {
    if (child.type === "text" && child.value && child.value.includes(TOKEN_PREFIX)) {
      next.push(...splitText(child.value));
    } else {
      injectMathTokens(child);
      next.push(child);
    }
  }
  node.children = next;
}

export function slotIdFromProps(props: Record<string, unknown>): string | undefined {
  const node = props.node as { properties?: Record<string, unknown> } | undefined;
  const fromNode = node?.properties?.dataEdubdMath ?? node?.properties?.["data-edubd-math"];
  const direct = props["data-edubd-math"] ?? props.dataEdubdMath ?? fromNode;
  if (direct != null && direct !== false) return String(direct);
  const className = props.className;
  const cls = Array.isArray(className) ? className.join(" ") : typeof className === "string" ? className : "";
  return /(?:^|\s)edubd-math-(\d+)(?:\s|$)/.exec(cls)?.[1];
}
