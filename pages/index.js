import Head from "next/head";
import styles from "../styles/Home.module.css";
import Link from "next/link";
import { getAll } from "../scriptures";

export default function Home() {
  const allScripture = getAll();

  return (
    <div className={styles.container}>
      <Head>
        <title>Kinh sáng tối</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href={`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap`}
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Bộ kinh sáng tối</h1>

        <p className={styles.description}>
          Biên soạn <code className={styles.code}>dat</code>
        </p>

        <div className={styles.grid}>
          {allScripture.map((item) => (
            <Link href={`/scriptures/${item.slug}`}>
              <a className={styles.card}>
                <h3>{item.name} &rarr;</h3>
                <p>{item.topic}</p>
              </a>
            </Link>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <a href="#" target="_blank" rel="noopener noreferrer">
          Powered by{" "}
          <img src="/vercel.svg" alt="Logo" className={styles.logo} />
        </a>
      </footer>
    </div>
  );
}
