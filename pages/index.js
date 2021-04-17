import Head from "next/head";
import Link from "next/link";
import { getAll } from "../scriptures";

export default function Home() {
  const allScripture = getAll();

  return (
    <div className="flex flex-col py-2 min-h-screen items-center justify-center ">
      {/* <Head>
        <title>Kinh sáng tối</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href={`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap`}
          rel="stylesheet"
        />
      </Head> */}

      <main className="px-20 flex flex-1 flex-col items-center justify-center">
        <h1 className="text-blue-500 text-center text-6xl">Bộ kinh sáng tối</h1>

        <p className="text-center text-2xl">
          Biên soạn{" "}
          <code className="text-sm rounded-md border border-gray-500 p-1">
            dat
          </code>
        </p>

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

      <footer className="w-full h-20 border-t border-gray-300 flex justify-center items-center">
        <a href="#" target="_blank" rel="noopener noreferrer">
          Powered by{" "}
          <div>
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M9.504 1.132a1 1 0 01.992 0l1.75 1a1 1 0 11-.992 1.736L10 3.152l-1.254.716a1 1 0 11-.992-1.736l1.75-1zM5.618 4.504a1 1 0 01-.372 1.364L5.016 6l.23.132a1 1 0 11-.992 1.736L4 7.723V8a1 1 0 01-2 0V6a.996.996 0 01.52-.878l1.734-.99a1 1 0 011.364.372zm8.764 0a1 1 0 011.364-.372l1.733.99A1.002 1.002 0 0118 6v2a1 1 0 11-2 0v-.277l-.254.145a1 1 0 11-.992-1.736l.23-.132-.23-.132a1 1 0 01-.372-1.364zm-7 4a1 1 0 011.364-.372L10 8.848l1.254-.716a1 1 0 11.992 1.736L11 10.58V12a1 1 0 11-2 0v-1.42l-1.246-.712a1 1 0 01-.372-1.364zM3 11a1 1 0 011 1v1.42l1.246.712a1 1 0 11-.992 1.736l-1.75-1A1 1 0 012 14v-2a1 1 0 011-1zm14 0a1 1 0 011 1v2a1 1 0 01-.504.868l-1.75 1a1 1 0 11-.992-1.736L16 13.42V12a1 1 0 011-1zm-9.618 5.504a1 1 0 011.364-.372l.254.145V16a1 1 0 112 0v.277l.254-.145a1 1 0 11.992 1.736l-1.735.992a.995.995 0 01-1.022 0l-1.735-.992a1 1 0 01-.372-1.364z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          DAT
        </a>
      </footer>
    </div>
  );
}
