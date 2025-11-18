'use client';
import Link from 'next/link';

export default function CandadosPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-2">
            <div className="w-full max-w-2xl">
                {/* Título principal */}
                <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center mb-3 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                    Siempre me recuerda a ti 
                </h1>

                {/* Contenedor del video */}
                <div className="bg-black rounded-2xl shadow-2xl border-4 border-red-600 p-4 md:p-6 mb-3">
                    {/* Video de YouTube */}
                    <div className="aspect-video w-full">
                        <iframe
                            className="w-full h-full rounded-lg"
                            src="https://www.youtube.com/embed/U28pYrR8TI0"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                <h1 className="font-caveat font-bold text-red-600 text-2xl md:text-3xl text-center mb-3 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                    Me tiene mal - Paulo Londra
                </h1>

                {/* Separador con línea punteada */}
                <div className="border-t-4 border-dashed border-red-600 my-3"></div>

                {/* Título y botón de retorno */}
                <div className="text-center">
                    <h2 className="font-caveat font-bold text-red-600 text-3xl md:text-4xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mb-3">
                        Para ti ❤️
                    </h2>
                    
                    <Link href="/isabel">
                        <button className="px-6 py-2 bg-white border-4 border-red-600 text-red-600 rounded-full font-bold font-caveat text-lg hover:bg-red-50 transition-all shadow-lg">
                            ATRAS
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}