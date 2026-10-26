import Head from "next/head";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import PrayerAnimation from "../components/prayer-animation";

export default function Home() {
  const allScripture = useQuery(api.scriptures.getAll);

  return (
    <div className="min-h-screen">
      <Head>
        <title>Scriptures - Tuần 9 ngày</title>
        <meta name="description" content="Kinh Tuần 9 ngày Mẹ Hằng Cứu Giúp" />
      </Head>

      <div className="pt-16 pb-32">
        <main className="relative max-w-5xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <PrayerAnimation size={144} className="mx-auto" />
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Kinh <span className="text-brand-blue">Tuần 9 ngày</span>
            </h1>
            <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
              Khẩn cầu cùng Mẹ Hằng Cứu Giúp qua chín ngày cầu nguyện đầy sốt sắng và hy vọng.
            </p>
          </div>

          {allScripture === undefined ? (
            <div className="flex justify-center items-center h-64">
              <PrayerAnimation size={112} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allScripture.map((item, index) => (
                <Link key={item.slug} href={`/scriptures/${item.slug}`} className="group">
                  <div className="card h-full group-hover:border-brand-blue/30 group-hover:bg-white transition-all">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-brand-blue font-bold text-xl mb-6 group-hover:bg-blue-50 transition-colors">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">
                      {item.topic}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 italic">
                      {item.name}
                    </p>
                    <div className="mt-auto flex items-center text-brand-blue font-semibold text-sm">
                      Bắt đầu cầu nguyện
                      <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
