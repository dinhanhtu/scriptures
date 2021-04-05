import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Kinh sáng tối</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Bộ kinh sáng tối</h1>

        <p className={styles.description}>
          Biên soạn <code className={styles.code}>dat</code>
        </p>

        <div className={styles.grid}>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <h3>Tuần 9 ngày &rarr;</h3>
            <p>Đức Mẹ Hằng Cứu Giúp</p>
          </a>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <h3>Tuần 9 ngày &rarr;</h3>
            <p>Đức Mẹ Hằng Cứu Giúp</p>
          </a>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <h3>Tuần 9 ngày &rarr;</h3>
            <p>Đức Mẹ Hằng Cứu Giúp</p>
          </a>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <h3>Tuần 9 ngày &rarr;</h3>
            <p>Đức Mẹ Hằng Cứu Giúp</p>
          </a>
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
