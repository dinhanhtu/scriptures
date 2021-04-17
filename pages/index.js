import Head from "next/head";
import Link from "next/link";
import { getAll } from "../scriptures";

export default function Home() {
  const allScripture = getAll();

  return (
    <div className="flex flex-col py-2 min-h-screen items-center justify-center ">
      <main className="px-20 flex flex-1 flex-col items-center justify-center">
        <h1 className="text-blue-500 text-center text-6xl">Tuần 9 ngày</h1>

        <div className="flex items-center justify-center flex-wrap max-w-4xl mt-12">
          {allScripture.map((item) => (
            <Link href={`/scriptures/${item.slug}`}>
              <a className="m-2 p-6 text-left no-underline border rounded-lg hover:text-blue-400 hover:border-blue-300 transition duration-200 ease-in-out bg-gray-50 bg-opacity-70 backdrop-filter backdrop-blur-lg">
                <h3>{item.name} &rarr;</h3>
                <p>{item.topic}</p>
              </a>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
