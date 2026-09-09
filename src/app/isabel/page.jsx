'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function IsabelPage() {
    return (
        <div className="min-h-screen relative flex items-center justify-center px-4">
            <div className="flex flex-col items-center justify-center w-full max-w-xl">
                {/* GIF */}
                <div className="mb-4 flex justify-center">
                    <Image
                        src="/GiftElecciones.webp"
                        alt="elecciones Gift"
                        width={120}
                        height={120}
                        priority
                        unoptimized
                    />
                </div>

                {/* Título */}
                <h1 className="mb-3 text-center">
                    <span className="block font-kalam font-bold text-red-600 text-2xl md:text-3xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                        PARA TI
                    </span>
                    <span className="block font-kalam text-white text-sm md:text-base drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mt-1">
                        ESPERO TE GUSTE BRUJITA, TE AMO!
                    </span>
                </h1>

                {/* Grid de 4 opciones */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-4">
                    {/* Opción 1 - Fotos */}
                    <Link href="/isabel/fotos">
                        <div className="bg-white/60 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-all shadow-lg border-4 border-red-600 aspect-square">
                            <div className="text-4xl mb-1">
                                <Image
                                    src="/bt21/bt21caballo.webp"
                                    alt="Mang"
                                    width={120}
                                    height={120}
                                    priority
                                    unoptimized
                                />
                            </div>
                        </div>
                    </Link>

                    {/* Opción 2 - Flores */}
                    <Link href="/isabel/flores">
                        <div className="bg-white/60 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-all shadow-lg border-4 border-red-600 aspect-square">
                            <div className="text-4xl mb-1">
                                <Image
                                    src="/bt21/bt21perro.webp"
                                    alt="Chimmy"
                                    width={120}
                                    height={120}
                                    priority
                                    unoptimized
                                />
                            </div>
                        </div>
                    </Link>

                    {/* Opción 3 - Candados */}
                    <Link href="/isabel/candados">
                        <div className="bg-white/60 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-all shadow-lg border-4 border-red-600 aspect-square">
                            <div className="text-4xl mb-1">
                                <Image
                                    src="/bt21/bt21galleta.webp"
                                    alt="Shooky"
                                    width={120}
                                    height={120}
                                    priority
                                    unoptimized
                                />
                            </div>
                        </div>
                    </Link>

                    {/* Opción 4 - Carta */}
                    <Link href="/isabel/carta">
                        <div className="bg-white/60 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-all shadow-lg border-4 border-red-600 aspect-square">
                            <div className="text-4xl mb-1">
                                <Image
                                    src="/bt21/bt21oveja.webp"
                                    alt="RJ"
                                    width={120}
                                    height={120}
                                    priority
                                    unoptimized
                                />
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
