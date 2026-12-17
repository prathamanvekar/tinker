import HighlightedCode from "./HighlightedCode";
import React, { type ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check } from "lucide-react";
function plainDashes() {
  return (tree: any) => {
    function walk(node: any) {
      if (node.type === "text") node.value = node.value.replace(/—/g, "-");
      for (const child of node.children || []) walk(child);
    }
    walk(tree);
  };
}
export function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = React.useState(false);
  const [error, setError] = React.useState("");
  const highlighted = React.Children.map(children, (child) => {
    if (
      !React.isValidElement<{ children?: ReactNode; className?: string }>(
        child,
      ) ||
      child.type !== "code" ||
      typeof child.props.children !== "string"
    )
      return child;
    const className = child.props.className || "";
    return (
      <HighlightedCode
        code={child.props.children}
        language={className.match(/language-([\w+-]+)/)?.[1]}
        className={className}
      />
    );
  });
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>Code / output</span>
        <button
          type="button"
          aria-label="Copy code"
          onClick={async (e) => {
            const text =
              e.currentTarget.closest(".code-block")?.querySelector("pre")
                ?.textContent || "";
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            } catch {
              setError("Copy unavailable. Select the code to copy it.");
            }
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}{" "}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>{highlighted}</pre>
      {error && <small role="status">{error}</small>}
    </div>
  );
}
export default function MessageContent({
  text,
  role,
}: {
  text: string;
  role: string;
}) {
  const marker = " Results: ";
  const sourceMarker = " Example source: ";
  const start = text.indexOf(marker),
    end = text.indexOf(sourceMarker);
  if (
    role === "user" &&
    text.startsWith("Explain these existing compatibility results.") &&
    start > 0 &&
    end > start
  ) {
    let results;
    try {
      results = JSON.parse(text.slice(start + marker.length, end));
    } catch {
      /* Preserve raw context if it does not parse. */
    }
    return (
      <div className="message-content">
        <p>
          Explain the recorded compatibility results using the included service
          source.
        </p>
        <details>
          <summary>Request context and recorded results</summary>
          <p className="muted">
            This is an explanation request, not a new test run.
          </p>
          <CodeBlock>
            <code>
              {results
                ? JSON.stringify(results, null, 2)
                : text.slice(start + marker.length, end)}
            </code>
          </CodeBlock>
          <h3>Service source</h3>
          <CodeBlock>
            <code>{text.slice(end + sourceMarker.length)}</code>
          </CodeBlock>
          <details>
            <summary>Original request</summary>
            <pre className="plain-message">{text}</pre>
          </details>
        </details>
      </div>
    );
  }
  if (role === "user")
    return (
      <div className="message-content plain-message">
        {text.replace(/—/g, "-")}
      </div>
    );
  return (
    <div className="message-content markdown">
      <Markdown
        remarkPlugins={[remarkGfm, plainDashes]}
        components={{
          pre: CodeBlock,
          table: ({ children }) => (
            <div
              className="table-scroll"
              role="region"
              aria-label="Response table"
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
          a: ({ children, href }) => (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
