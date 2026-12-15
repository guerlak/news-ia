import './globals.css';

export const metadata = {
  title: 'Em construção | News IA',
  description:
    'O News IA está em construção. Em breve, notícias e análises sobre inteligência artificial.',
};

/** @type {import('next').Viewport} */
export const viewport = {
  colorScheme: 'light dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
