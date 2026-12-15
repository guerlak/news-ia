'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Confetti = dynamic(() => import('react-confetti'), { ssr: false });

/**
 * Triggers a one-time confetti animation across the viewport when the page loads.
 */
export default function ConfettiBurst() {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [done, setDone] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  if (done || viewport.width === 0 || viewport.height === 0) {
    return null;
  }

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      recycle={false}
      numberOfPieces={300}
      onConfettiComplete={() => setDone(true)}
    />
  );
}
