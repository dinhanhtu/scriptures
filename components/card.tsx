import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  rubricMeta?: string;
  children: ReactNode;
  link?: string;
  linkName?: string;
}

function Card({ title, subtitle, rubricMeta, children, link, linkName }: CardProps) {
  return (
    <article className="missal-folio rounded-lg px-6 py-8 sm:px-12 sm:py-12">
      {(subtitle || title) && (
        <header className="pb-6 mb-8 border-b border-rule">
          {subtitle && (
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rubric-kicker">{subtitle}</span>
              {rubricMeta && (
                <>
                  <span className="text-rule" aria-hidden="true">&middot;</span>
                  <span className="text-xs font-medium text-muted">{rubricMeta}</span>
                </>
              )}
            </div>
          )}
          {title && (
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink leading-tight tracking-tight">
              {title}
            </h1>
          )}
        </header>
      )}

      <div>{children}</div>

      {link && (
        <footer className="mt-10 pt-6 border-t border-rule flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="italic text-sm text-muted">
            Amen.
          </span>
          <Link
            href={link}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover transition-colors duration-150"
          >
            <span>{linkName || "Bài tiếp theo"}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </footer>
      )}
    </article>
  );
}

export default Card;
