'use client';
import { useEffect, useState } from 'react';

const lyrics = [
    { start: 0, text: '' },
    { start: 5.68, text: 'AUNQUE TE HAGA MUNCHAR' },
    { start: 9.33, text: 'WAIT' },
    { start: 12.19, text: 'Y SI PUDIERA ESCOGER MIS SUEÑOS' },
    { start: 14.85, text: 'YO SOÑARÍA CONTIGO NADA MÁS' },
    { start: 18.16, text: 'MAMI, YO HE TRATADO DE PICHAR TODO ESTE TIEMPO' },
    { start: 21.11, text: 'PERO ME PREGUNTO DÓNDE ES QUE TÚ ESTÁS' },
    { start: 24.38, text: 'Y SI PUDIERA ESCOGER MIS SUEÑOS' },
    { start: 27.67, text: 'YO SOÑARÍA CONTIGO NADA MÁS' },
    { start: 30.69, text: 'MAMI, YO HE TRATADO DE PICHAR TODO ESTE TIEMPO' },
    { start: 33.81, text: 'PERO ME HACES FALTA Y ESA ES LA VERDAD' },
    { start: 38.41, text: 'QUIERO QUE ME DIGAS QUE ME EXTRAÑAS' },
    { start: 41.72, text: 'EY, YEAH, EY, YEAH-YEAH (ESCUCHA)' },
    { start: 44.79, text: 'QUIERO QUE ME DIGAS QUE ME EXTRAÑAS' },
    { start: 47.96, text: 'EY, YEAH-YEAH-YEAH (ESCUCHA)' },
    { start: 50.92, text: 'Y QUE A PESAR DE TODO, A PESAR DE TODO' },
    { start: 54.23, text: 'TODAVÍA PIENSAN EN NOSOTROS DOS' },
    { start: 57.25, text: 'QUE ESO DE DECIR "ADIÓS" SIEMPRE FUE UN ERROR' },
    { start: 60.20, text: 'Y AUNQUE SEA UN CANTITO, TENGO DE TU CORAZÓN' },
    { start: 63.41, text: 'NO SABES QUE MIRO EL PHONE EN LA NOCHE' },
    { start: 65.84, text: 'IMAGINANDO QUE ERES TÚ LA QUE ME ESTÁ LLAMANDO PA VOLVER' },
    { start: 69.90, text: 'QUE TE ARREPIENTAS DE ALEJARTE' },
    { start: 72.24, text: 'Y AUNQUE SABES QUE ES TARDE, ME PREGUNTAS SI TE QUIERO VER' },
    { start: 77.32, text: 'LE LLEGUÉ CON FLORES A TU FRONT DOOR' },
    { start: 80.47, text: 'NO HICE NADA Y HASTA TE PEDÍ PERDÓN' },
    { start: 83.41, text: 'TÚ SOLO QUERÍAS PONERME A COMPETIR' },
    { start: 86.23, text: 'Y YO SOY DEMASIADO PA ESA MIERDA, NENA' },
    { start: 89.92, text: 'TE CEGASTE, PERO CON EL TIEMPO VERÁS' },
    { start: 92.73, text: 'QUE ESTE AMOR QUE TE DI NO TE LO DA CUALQUIERA' },
    { start: 95.91, text: 'CONTIGO QUERÍA EL MUNDO, PA TI SOLO FUI UNO MÁS' },
    { start: 98.84, text: '¿CÓMO QUIERES QUE NO ME DUELA?' },
    { start: 100.48, text: 'SI ESTE AMOR SE MUERE' },
    { start: 102.90, text: 'QUE NO SE TE OLVIDE QUIÉN ERES' },
    { start: 106.28, text: 'NADIE TE QUIERE COMO EL NENE' },
    { start: 109.48, text: 'ESPERO QUE TE DESVELES' },
    { start: 111.85, text: 'PENSANDO EN MÍ Y ME LLAMES DICIÉNDOME QUE ME EXTRAÑAS' },
    { start: 117.04, text: 'ESCUCHA' },
    { start: 118.59, text: 'QUIERO QUE ME DIGAS QUE ME EXTRAÑAS' },
    { start: 121.44, text: 'EY, YEAH-YEAH-YEAH-YEAH (ESCUCHA)' },
    { start: 124.41, text: 'QUIERO QUE ME DI-' },
    { start: 127.76, text: '(ME HACES FALTA)', accent: true },
    { start: 142.69, text: 'DIME' },
    { start: 148.85, text: '¿CÓMO LE HACES PA NO SENTIR NADA?' },
    { start: 156.32, text: 'YA NO PUEDO SER TU AMIGO' },
    { start: 163.52, text: 'SI NO TE PARO DE PENSAR' },
    { start: 169.45, text: '' },
];

export default function NuevaPage() {
    const [currentLyric, setCurrentLyric] = useState(0);

    useEffect(() => {
        const audio = document.querySelector('audio');
        if (!audio) return;

        const updateLyric = () => {
            const nextLyric = lyrics.reduce((currentIndex, lyric, index) => (
                audio.currentTime >= lyric.start ? index : currentIndex
            ), 0);

            setCurrentLyric(nextLyric);
        };

        audio.addEventListener('timeupdate', updateLyric);
        audio.addEventListener('loadedmetadata', updateLyric);
        updateLyric();

        return () => {
            audio.removeEventListener('timeupdate', updateLyric);
            audio.removeEventListener('loadedmetadata', updateLyric);
        };
    }, []);

    return (
        <main className="min-h-screen flex items-center justify-center overflow-hidden px-4 py-16" aria-label="Letra de la canción">
            <div className="w-full max-w-7xl text-center" aria-live="polite">
                <p
                    key={lyrics[currentLyric].start}
                    className={`lyrics-display lyrics-enter ${lyrics[currentLyric].accent ? 'text-red-600' : 'text-white/80'} text-[clamp(3rem,10vw,9rem)] leading-[0.88] uppercase break-words`}
                >
                    {lyrics[currentLyric].text}
                </p>
            </div>
        </main>
    );
}
