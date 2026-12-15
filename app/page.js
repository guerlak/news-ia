import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            IA
          </span>
          <span>News IA</span>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.card}>
          <p className={styles.badge}>
            <span className={styles.pulseDot} aria-hidden="true" />
            <span>Em construção</span>
          </p>

          <h1 className={styles.title}>Estamos preparando novidades</h1>

          <p className={styles.description}>
            O portal News IA está sendo construído para trazer notícias,
            análises e tendências sobre inteligência artificial de forma clara e
            direta.
          </p>

          <hr className={styles.divider} aria-hidden="true" />

          <p className={styles.meta}>Voltaremos em breve.</p>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© 2026 News IA</p>
      </footer>
    </div>
  );
}
