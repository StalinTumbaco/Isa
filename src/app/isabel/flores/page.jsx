'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function FloresPage() {
    const leftMessages = [
        "Cada momento contigo, cada llamada, cada mensaje, es muy especial para mi",
        "Deseo que me llegues a amar tanto como yo te amo a ti",
        "Tu sonrisa es lo mas lindo que he visto en mi vida",
        "Si me preguntaran por qué te amo, no sabría por dónde empezar",
        "Pero hay algo que si se y es que quiero pasar el resto de mi vida a tu lado"
    ];

    const rightMessages = [
        "No quiero parecer intenso, pero quiero demostrate lo importante que eres para mi",
        "Quiero verte crecer como persona y apoyarte en cada paso que des",
        "Solo tu y yo contra el mundo, voy a quedarme a tu lado cuando todo se nos ponga feo",
        "Cuando lo mas comun pierda sentido siempre vas a poder venir conmigo",
        "Dale vamonos y perdamonos, tirame una magia y llevame en tu escoba"
    ];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-4">
            <div className="w-full max-w-5xl">
                {/* Contenedor principal - Grid de 3 columnas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-6">
                    {/* Columna izquierda - mensajes */}
                    <div className="flex flex-col gap-3">
                        {leftMessages.map((message, index) => (
                            <div key={index} className="bg-white border-3 border-red-600 rounded-full px-4 py-2 shadow-lg">
                                <p className="font-kalam text-red-600 text-xs text-center">
                                    {message}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Columna central - Ramo de flores (DIV SEPARADO - MÁS LARGO) */}
                    <div className="flex flex-col items-center justify-center bg-white/90 rounded-3xl py-12 px-6 shadow-2xl border-4 border-red-600 min-h-[400px]">
                        <div className="text-8xl mb-3">
                            <Image
                                src="/OliverFlores.webp"
                                alt="elecciones Gift"
                                width={200}
                                height={200}
                                priority
                                unoptimized
                            />                            
                        </div>
                        <h2 className="font-caveat font-bold text-red-600 text-4xl text-center">
                            OLIVER
                        </h2>
                        <p className="font-kalam text-red-600 text-lg text-center mt-2">
                            NUESTRO HIJO AMADO
                        </p>
                    </div>

                    {/* Columna derecha - mensajes */}
                    <div className="flex flex-col gap-3">
                        {rightMessages.map((message, index) => (
                            <div key={index} className="bg-white border-3 border-red-600 rounded-full px-4 py-2 shadow-lg">
                                <p className="font-kalam text-red-600 text-xs text-center">
                                    {message}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Separador con línea punteada */}
                <div className="border-t-4 border-dashed border-red-600 my-4"></div>

                {/* Título y botón de retorno */}
                <div className="text-center">
                    <h1 className="font-caveat font-bold text-red-600 text-5xl md:text-6xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mb-4">
                        De mi para ti
                    </h1>
                    
                    <Link href="/isabel">
                        <button className="px-6 py-2 bg-white border-4 border-red-600 text-red-600 rounded-full font-bold font-caveat text-xl hover:bg-red-50 transition-all shadow-lg">
                            ATRAS
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
