const names = ['Rafael', 'Mariana', 'Martina', 'Gabi'];

export default function Home() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          textAlign: 'center',
          fontSize: '2rem',
          lineHeight: 1.8,
        }}
      >
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
