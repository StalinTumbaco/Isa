'use client';
import Link from 'next/link';

export default function CartaPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-4">
            <div className="w-full max-w-3xl">
                {/* Título principal */}
                <h1 className="font-caveat font-bold text-red-600 text-3xl md:text-4xl text-center mb-4 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                    Por ti quemo dos millones como Pablo Escobar
                </h1>

                {/* Contenedor de la carta con scroll */}
                <div className="bg-[#f5f0e8] rounded-2xl shadow-2xl border-4 border-red-600 p-6 md:p-8 mb-4">
                    {/* Área de scroll sin barra visible */}
                    <div 
                        className="max-h-[280px] md:max-h-[320px] overflow-y-auto pr-2"
                        style={{
                            scrollbarWidth: 'none', /* Firefox */
                            msOverflowStyle: 'none', /* IE and Edge */
                        }}
                    >
                        <style jsx>{`
                            div::-webkit-scrollbar {
                                display: none; /* Chrome, Safari, Opera */
                            }
                        `}</style>

                        <div className="space-y-4 font-kalam text-gray-800 text-sm md:text-base leading-relaxed">
                            <p>
                                Hola brujita, ¿Como estas?, esto es en lo que eh estado trabajando estos días, 
                                quería escribirte una carta para expresarte todo lo que siento por ti, 
                                aunque a veces las palabras no son suficientes para describir lo especial 
                                que eres para mí.
                            </p>

                            <p>
                                Pero con esto quiero demostrarte lo mucho que pienso en ti y lo mucho que te quiero,
                                quiero que sepas que voy enserio y quiero que te enamores de mi algun dia,
                                no importa cuanto tarde, quiero hacerte lo mas feliz que pueda
                                la distancia me juega una mala pasada, lose, pero viajaria cada semana contal de verte
                                quiero conocerte mas, quiero saber todo sobre ti, tus gustos, tus sueños, tus miedos,
                                todo lo que te hace ser la persona maravillosa que eres.
                            </p>

                            <p>
                                Se que puedo llegar a ser muy intenso a veces, puede que te llegue a incomodar mi actuar
                                pero es que no puedo evitarlo, quiero demostrate siempre lo mucho que me gustas y lo importante
                                que eres para mi y espero llegar a ser alguien especial en tu vida.
                                Asi que si te llego a incomodar o fastidiar me lo puedes decir y si nunca llegas a sentir lo mismo por mi
                                lo entendere, solo quiero que seas feliz, aunque no sea conmigo.
                            </p>

                            <div className="text-right mt-6">
                                <p className="font-caveat text-lg text-red-600">Con mucho amor,</p>
                                <p className="font-caveat text-xl text-red-600 mt-1">El futuro amor de tu vida</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Separador con línea punteada */}
                <div className="border-t-4 border-dashed border-red-600 my-4"></div>

                {/* Título y botón de retorno */}
                <div className="text-center">
                    <h2 className="font-caveat font-bold text-red-600 text-4xl md:text-5xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mb-4">
                        Carta para mi amada
                    </h2>
                    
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