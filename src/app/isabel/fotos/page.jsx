'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function FotosPage() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const photos = [
        {
            type: 'image',
            src: '/momentos/foto1.webp',
            message: 'Verte me recuerda lo lindo que es enamorarse',
            leftIcon: '/bt21/bt21caballo.webp',
            rightIcon: '/bt21/bt21caballo.webp'
        },
        {
            type: 'image',
            src: '/momentos/foto2.webp',
            message: 'Cada momento contigo es especial',
            leftIcon: '/bt21/bt21corazon.webp',
            rightIcon: '/bt21/bt21corazon.webp'
        },
        {
            type: 'image',
            src: '/momentos/foto3.webp',
            message: 'Hablar contigo es mi parte favorita del día',
            leftIcon: '/bt21/bt21galleta.webp',
            rightIcon: '/bt21/bt21galleta.webp'
        },
        {
            type: 'image',
            src: '/momentos/foto4.webp',
            message: 'Cada dia te amo más',
            leftIcon: '/bt21/bt21koala.webp',
            rightIcon: '/bt21/bt21koala.webp'
        },
        {
            type: 'image',
            src: '/momentos/foto5.webp',
            message: 'Llenaria mi galeria de solo fotos tuyas',
            leftIcon: '/bt21/bt21conejo.webp',
            rightIcon: '/bt21/bt21conejo.webp'
        },
        {
            type: 'video',
            src: '/momentos/video1.webm',
            message: 'No existe nadie ni quiero que exista nadie mas',
            leftIcon: '/bt21/bt21oveja.webp',
            rightIcon: '/bt21/bt21oveja.webp'
        },
        {
            type: 'video',
            src: '/momentos/video2.webm',
            message: 'Quiero que seas tu y solo tu',
            leftIcon: '/bt21/bt21perro.webp',
            rightIcon: '/bt21/bt21perro.webp'
        },
        {
            type: 'image',
            src: '/momentos/foto8.webp',
            message: 'Forever and always',
            leftIcon: '/slytherin.webp',
            rightIcon: '/slytherin.webp'
        }
    ];

    const nextPhoto = () => {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
    };

    const prevPhoto = () => {
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-4">
            <div className="w-full max-w-4xl">
                {/* Título principal */}
                <h1 className="font-caveat font-bold text-white text-2xl md:text-4xl text-center mb-4 md:mb-6 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                    No puedo evitar sonreír al verte 
                </h1>

                {/* Contenedor de foto estilo Polaroid con iconos */}
                <div className="flex items-center justify-center gap-2 md:gap-6 mb-4 md:mb-6">
                    {/* Flecha izquierda */}
                    <button
                        onClick={prevPhoto}
                        className="text-white hover:text-red-600 transition-all p-1 md:p-2 flex-shrink-0"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Iconos izquierdos - ocultos en móvil */}
                    <div className="hidden lg:flex flex-col gap-3 justify-center">
                        {[0, 1, 2, 3].map((i) => (
                            <Image
                                key={`left-${i}`}
                                src={photos[currentIndex].leftIcon}
                                alt="BT21"
                                width={70}
                                height={70}
                                className="object-contain"
                            />
                        ))}
                    </div>

                    {/* Foto/Video Polaroid - Responsive con altura fija en desktop */}
                    <div className="bg-white p-4 md:p-6 shadow-2xl rounded-lg w-full max-w-[280px] md:max-w-[350px] flex flex-col">
                        <div className="bg-black aspect-[3/4] md:h-[400px] md:aspect-auto flex items-center justify-center overflow-hidden mb-3 md:mb-4">
                            {photos[currentIndex].type === 'image' ? (
                                <Image
                                    src={photos[currentIndex].src}
                                    alt={photos[currentIndex].message}
                                    width={400}
                                    height={533}
                                    className="object-cover w-full h-full"
                                />
                            ) : (
                                <video
                                    key={currentIndex}
                                    src={photos[currentIndex].src}
                                    autoPlay
                                    loop
                                    playsInline
                                    className="object-cover w-full h-full"
                                />
                            )}
                        </div>
                        <p className="font-kalam text-center text-gray-800 text-base md:text-lg">
                            {photos[currentIndex].message}
                        </p>
                    </div>

                    {/* Iconos derechos - ocultos en móvil */}
                    <div className="hidden lg:flex flex-col gap-3 justify-center">
                        {[0, 1, 2, 3].map((i) => (
                            <Image
                                key={`right-${i}`}
                                src={photos[currentIndex].rightIcon}
                                alt="BT21"
                                width={70}
                                height={70}
                                className="object-contain"
                            />
                        ))}
                    </div>

                    {/* Flecha derecha */}
                    <button
                        onClick={nextPhoto}
                        className="text-white hover:text-red-600 transition-all p-1 md:p-2 flex-shrink-0"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Indicadores de fotos */}
                <div className="flex justify-center gap-2 mb-4 md:mb-6">
                    {photos.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${
                                index === currentIndex ? 'bg-red-600 w-6 md:w-8' : 'bg-white/50'
                            }`}
                        />
                    ))}
                </div>

                {/* Separador con línea punteada */}
                <div className="border-t-4 border-dashed border-red-600 my-3 md:my-4"></div>

                {/* Título y botón de retorno */}
                <div className="text-center">
                    <h2 className="font-caveat font-bold text-red-600 text-3xl md:text-5xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mb-3 md:mb-4">
                        ¿Como se supone que no me iba a enamorar?
                    </h2>
                    
                    <Link href="/isabel">
                        <button className="px-6 py-2 bg-white border-4 border-red-600 text-red-600 rounded-full font-bold font-caveat text-lg md:text-xl hover:bg-red-50 transition-all shadow-lg">
                            ATRAS
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
