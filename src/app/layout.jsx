'use client';
import './globals.css';
import { Kalam, Caveat } from 'next/font/google';
import { useRef, useEffect } from 'react';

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

export function playGlobalAudio() {
  if (globalAudioRef) {
    globalAudioRef.volume = 1;
    globalAudioRef.play();
    globalAudioRef.loop = true;
  }
}

export default function RootLayout({ children }) {
  const audioRef = useRef(null);

  useEffect(() => {
    globalAudioRef = audioRef.current;
  }, []);

  return (
    <html lang="es" className={`${kalam.variable} ${caveat.variable}`}>
      <body>
        <audio ref={audioRef} src="/MusicaFondo.mp3" />
        {children}
      </body>
    </html>
  );
}