'use client';
import { useState } from 'react';

export default function MensajeLayout({ children }) {
    const [isPlaying, setIsPlaying] = useState(true);

    const toggleAudio = () => {
        const audio = document.querySelector('audio');
        if (audio) {
            if (isPlaying) {
                audio.pause();
            } else {
                audio.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <>
            {children}
            
            {/* Botón de pausa/play en la esquina inferior izquierda */}
            <button
                onClick={toggleAudio}
                className="fixed bottom-6 left-6 w-14 h-14 bg-red-600 text-white rounded-full font-bold shadow-lg hover:bg-red-700 transition-all flex items-center justify-center z-50"
            >
                {isPlaying ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )}
            </button>
        </>
    );
}