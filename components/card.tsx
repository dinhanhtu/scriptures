import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  link?: string;
  linkName?: string;
}

function Card({ title, subtitle, children, link, linkName }: CardProps) {
  return (
    <div className="card">
      {title && (
        <h2 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-slate-500 font-medium mb-4">{subtitle}</p>
      )}
      <div className="prose prose-slate max-w-none mb-6">
        {children}
      </div>
      {link && (
        <Link 
          href={link}
          className="inline-flex items-center justify-center px-6 py-3 bg-brand-blue text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-200 active:scale-95"
        >
          {linkName || "Xem thêm"}
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      )}
    </div>
  );
}

export default Card;
