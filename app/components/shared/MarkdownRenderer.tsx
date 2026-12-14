import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

interface MarkdownRendererProps {
  content: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="space-y-5 text-ink-secondary leading-[1.78] text-[15.5px] sm:text-[16.5px] w-full min-w-0 break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const text = String(children);
            const id = slugifyHeading(text);
            return (
              <h2
                id={id}
                className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink mt-10 mb-3 scroll-mt-24"
              >
                {children}
              </h2>
            );
          },
          h3: ({ children }) => {
            const text = String(children);
            const id = slugifyHeading(text);
            return (
              <h3
                id={id}
                className="font-display text-xl font-semibold tracking-tight text-ink mt-8 mb-2.5 scroll-mt-24"
              >
                {children}
              </h3>
            );
          },
          h4: ({ children }) => (
            <h4 className="font-display text-lg font-semibold text-ink mt-6 mb-2">
              {children}
            </h4>
          ),
          p: ({ children }) => <p className="leading-[1.78]">{children}</p>,
          a: ({ href, children }) => {
            const isExternal = href?.startsWith("http");
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-accent underline decoration-accent/35 underline-offset-4 hover:decoration-accent transition-colors font-medium"
              >
                {children}
              </a>
            );
          },
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2 marker:text-accent/70">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2 marker:text-ink-muted marker:font-mono marker:text-sm">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-2 border-accent pl-5 py-1 text-ink italic bg-subtle/60 rounded-r-lg">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-8 border-line" />,
          strong: ({ children }) => (
            <strong className="font-semibold text-ink">{children}</strong>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-xl border border-line">
              <table className="w-full text-left text-sm border-collapse">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-subtle text-ink border-b border-line">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 font-semibold">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 border-t border-line">{children}</td>
          ),
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || "");
            const codeString = String(children).replace(/\n$/, "");
            const isBlock = Boolean(match) || codeString.includes("\n");

            if (isBlock) {
              return (
                <CodeBlock
                  value={{
                    code: codeString,
                    language: match ? match[1] : "text",
                  }}
                />
              );
            }

            return (
              <code
                className="px-1.5 py-0.5 rounded-md bg-subtle border border-line text-[0.875em] font-mono text-ink"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
