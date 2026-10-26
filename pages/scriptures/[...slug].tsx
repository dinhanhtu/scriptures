import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Card from "../../components/card";
import PrayerAnimation from "../../components/prayer-animation";
import TtsButton from "../../components/tts-button";
import { stripHtmlForSpeech } from "../../lib/speech";

function ScripturePage() {
  const router = useRouter();
  const { slug } = router.query;

  const scripture = useQuery(
    api.scriptures.getBySlug,
    typeof slug === 'object' && slug !== null ? { slug: slug[0] } : "skip"
  );

  if (scripture === undefined) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PrayerAnimation size={112} />
      </div>
    );
  }

  if (scripture === null) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <PrayerAnimation size={112} loop={false} className="mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Không tìm thấy nội dung!</h1>
        <button 
          onClick={() => router.push("/")}
          className="text-brand-blue font-semibold hover:underline"
        >
          &larr; Quay lại trang chủ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
      <Head>
        <title>{scripture.topic} - {scripture.name}</title>
      </Head>

      <div className="mb-8">
        <button 
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-blue font-medium transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Quay lại danh sách
        </button>
      </div>
      <TtsButton
        text={`${scripture.name}, ${scripture.topic}. ${stripHtmlForSpeech(scripture.content)}`}
      />

      <Card
        title={scripture.topic}
        subtitle={scripture.name}
        link={`/scriptures/${scripture.next}`}
        linkName="Ngày tiếp theo"
      >
        <div 
          className="scripture-content text-slate-700 leading-relaxed text-lg"
          dangerouslySetInnerHTML={{ __html: scripture.content }} 
        />
      </Card>
      
      <style jsx global>{`
        .scripture-content p {
          margin-bottom: 1.5rem;
        }
        .scripture-content em {
          color: #4D4AE8;
          font-style: italic;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}

export default ScripturePage;
