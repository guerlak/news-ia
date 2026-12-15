import { Suspense } from 'react';
import ConfettiBurst from './confetti';

export const dynamic = 'force-dynamic';

const TABNEWS_CONTENTS_API =
  'https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1';
const TABNEWS_OFFICIAL_URL = 'https://www.tabnews.com.br';

const styles = {
  main: {
    minHeight: '100dvh',
    display: 'grid',
    placeItems: 'center',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
  },
  section: {
    maxWidth: '36rem',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    padding: '2.5rem 2rem',
    borderRadius: '1rem',
    boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)',
    border: '1px solid #e2e8f0',
  },
  eyebrow: {
    margin: '0 0 0.75rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#2563eb',
  },
  heading: {
    margin: '0 0 1.25rem',
    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
    lineHeight: 1.25,
  },
  stats: {
    margin: '0 0 1.5rem',
    fontSize: '1.05rem',
    lineHeight: 1.6,
    color: '#334155',
  },
  link: {
    display: 'inline-block',
    padding: '0.75rem 1.25rem',
    borderRadius: '0.5rem',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.95rem',
  },
};

/**
 * Fetches the total number of published contents from the TabNews public API.
 */
async function getTabNewsTotalContents() {
  try {
    const response = await fetch(TABNEWS_CONTENTS_API, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });

    // Only the pagination header is needed; cancel the body stream to free the socket early.
    await response.body?.cancel();

    if (!response.ok) {
      return null;
    }

    const totalHeader = response.headers.get('x-pagination-total-rows');
    const total = Number(totalHeader);

    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TabNewsTotal() {
  const totalContents = await getTabNewsTotalContents();
  const formattedTotal =
    totalContents !== null ? totalContents.toLocaleString('pt-BR') : null;

  return (
    <p style={styles.stats}>
      {formattedTotal !== null ? (
        <>
          Total de conteúdos publicados no TabNews:{' '}
          <strong>{formattedTotal}</strong>
        </>
      ) : (
        'Não foi possível carregar o total de conteúdos do TabNews no momento.'
      )}
    </p>
  );
}

export default function Home() {
  return (
    <main style={styles.main}>
      <ConfettiBurst />

      <section style={styles.section}>
        <p style={styles.eyebrow}>Em construção</p>

        <h1 style={styles.heading}>
          Estamos neste exato momento construindo o IA NEWS.
        </h1>

        <Suspense
          fallback={
            <p style={styles.stats}>
              Total de conteúdos publicados no TabNews: carregando...
            </p>
          }
        >
          <TabNewsTotal />
        </Suspense>

        <a
          href={TABNEWS_OFFICIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          Acessar site oficial do TabNews
        </a>
      </section>
    </main>
  );
}
