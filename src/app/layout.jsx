'use client';
import './globals.css';
import { Kalam, Caveat } from 'next/font/google';
import { useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const kalam = Kalam({ 
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-kalam'
});

export const caveat = Caveat({ 
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-caveat'
});

let globalAudioRef = null;

export function playGlobalAudio(source = '/MusicaFondo.mp3') {
  if (globalAudioRef) {
    if (globalAudioRef.getAttribute('src') !== source) {
      globalAudioRef.src = source;
      globalAudioRef.load();
    }
    globalAudioRef.volume = 1;
    globalAudioRef.loop = true;
    globalAudioRef.play().catch(() => {});
  }
}

export default function RootLayout({ children }) {
  const audioRef = useRef(null);
  const pathname = usePathname();
  const audioSource = pathname?.startsWith('/isabel')
    ? '/AudioFondo.mp3'
    : pathname?.startsWith('/mensaje')
      ? '/MusicaFondo.mp3'
      : pathname?.startsWith('/nueva')
        ? '/AudioInicio.mp3'
        : null;

  useEffect(() => {
    const audio = audioRef.current;
    globalAudioRef = audio;

    if (!audio) return;

    audio.loop = true;
    audio.volume = 1;

    if (!audioSource) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      return;
    }

    audio.play().catch(() => {});

    return () => {
      if (globalAudioRef === audio) {
        globalAudioRef = null;
      }
    };
  }, [audioSource]);

  return (
    <html lang="es" className={`${kalam.variable} ${caveat.variable}`}>
      <body>
        <audio ref={audioRef} src={audioSource ?? undefined} />
        {children}
      </body>
    </html>
  );
}
