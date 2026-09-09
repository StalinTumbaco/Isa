'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { playGlobalAudio } from './layout';

export default function HomePage() {
    const router = useRouter();

    const handleClick = () => {
        playGlobalAudio('/AudioInicio.mp3');
        router.push('/nueva');
    };

    const handleVersion1Click = () => {
        playGlobalAudio('/AudioFondo.mp3');
        router.push('/isabel');
    };

    const handleVersion2Click = () => {
        playGlobalAudio('/MusicaFondo.mp3');
        router.push('/mensaje');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-2">
            <div className="flex flex-col items-center justify-center w-full">
                <div className="mb-4 flex justify-center">
                    <Image
                        src="/HomeGif.webp"
                        alt="Home Gift"
                        width={120}
                        height={120}
                        priority
                        unoptimized
                    />
                </div>
                <h1 className="mb-2 text-center">
                    <span className="block font-kalam font-bold text-red-600 text-3xl md:text-5xl lg:text-6xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                        PARA MI BRUJITA
                    </span>
                    <span className="block font-caveat font-bold text-white text-4xl md:text-6xl lg:text-7xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mt-2">
                        Isabel Paulett Guiracocha Castro
                    </span>
                </h1>
                <p className="font-kalam text-red-600 text-base md:text-lg mt-2 mb-6 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-center">
                    I LOVE YOU
                </p>
                <div className="flex justify-center w-full">
                    <button
                        className="px-4 py-1 border-2 border-red-600 text-white rounded-full font-bold font-caveat text-base hover:bg-red-50 transition-all shadow-md"
                        onClick={handleClick}
                    >
                        INICIAR
                    </button>
                </div>
            </div>

            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
                <button
                    className="px-4 py-2 border-2 border-red-600 bg-black/50 text-white rounded-full font-bold font-caveat text-base hover:bg-red-600 transition-all shadow-md"
                    onClick={handleVersion1Click}
                >
                    VERSIÓN 1
                </button>
                <button
                    className="px-4 py-2 border-2 border-red-600 bg-black/50 text-white rounded-full font-bold font-caveat text-base hover:bg-red-600 transition-all shadow-md"
                    onClick={handleVersion2Click}
                >
                    VERSIÓN 2
                </button>
            </div>
        </div>
    );
}
