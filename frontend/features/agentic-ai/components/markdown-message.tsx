import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

type MarkdownMessageProps = {
  content: string;
};

export function MarkdownMessage({ content }: MarkdownMessageProps) {
  return (
    <div className="markdown-body text-sm leading-7 text-foreground/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="mb-4 list-disc space-y-2 pl-5 last:mb-0">{children}</ul>,
          ol: ({ children }) => <ol className="mb-4 list-decimal space-y-2 pl-5 last:mb-0">{children}</ol>,
          h3: ({ children }) => <h3 className="mb-3 mt-6 text-lg font-semibold first:mt-0">{children}</h3>,
          strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
          code: ({ children, className }) => {
            const isBlock = Boolean(className);

            if (!isBlock) {
              return <code className="tech-copy rounded bg-surface-strong px-1.5 py-0.5 text-[0.92em] text-accent">{children}</code>;
            }

            return <code className={className}>{children}</code>;
          },
          pre: ({ children }) => <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm">{children}</pre>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}