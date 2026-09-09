'use client';
import { useEffect, useRef, useState } from 'react';

export default function MensajePage() {
    const [isSection1Visible, setIsSection1Visible] = useState(true);
    const [isSection2Visible, setIsSection2Visible] = useState(false);
    const [isSection3Visible, setIsSection3Visible] = useState(false);
    const [isSection4Visible, setIsSection4Visible] = useState(false);
    const [isSection5Visible, setIsSection5Visible] = useState(false);
    const [isSection6Visible, setIsSection6Visible] = useState(false);
    const [isSection7Visible, setIsSection7Visible] = useState(false);
    const [isSection8Visible, setIsSection8Visible] = useState(false);
    const [isSection9Visible, setIsSection9Visible] = useState(false);
    const [isSection10Visible, setIsSection10Visible] = useState(false);
    const [isSection11Visible, setIsSection11Visible] = useState(false);
    const [isSection12Visible, setIsSection12Visible] = useState(false);
    const [isSection13Visible, setIsSection13Visible] = useState(false);
    const [isSection14Visible, setIsSection14Visible] = useState(false);
    const [isSection15Visible, setIsSection15Visible] = useState(false);
    const [isSection16Visible, setIsSection16Visible] = useState(false);
    const [isSection17Visible, setIsSection17Visible] = useState(false);
    const [isSection18Visible, setIsSection18Visible] = useState(false);
    const [isSection19Visible, setIsSection19Visible] = useState(false);
    const [isSection20Visible, setIsSection20Visible] = useState(false);
    const [isSection21Visible, setIsSection21Visible] = useState(false);
    const [isSection22Visible, setIsSection22Visible] = useState(false);
    const [isSection23Visible, setIsSection23Visible] = useState(false);
    const [isSection24Visible, setIsSection24Visible] = useState(false);
    const [isFinalSectionVisible, setIsFinalSectionVisible] = useState(false);
    const section1Ref = useRef(null);
    const section2Ref = useRef(null);
    const section3Ref = useRef(null);
    const section4Ref = useRef(null);
    const section5Ref = useRef(null);
    const section6Ref = useRef(null);
    const section7Ref = useRef(null);
    const section8Ref = useRef(null);
    const section9Ref = useRef(null);
    const section10Ref = useRef(null);
    const section11Ref = useRef(null);
    const section12Ref = useRef(null);
    const section13Ref = useRef(null);
    const section14Ref = useRef(null);
    const section15Ref = useRef(null);
    const section16Ref = useRef(null);
    const section17Ref = useRef(null);
    const section18Ref = useRef(null);
    const section19Ref = useRef(null);
    const section20Ref = useRef(null);
    const section21Ref = useRef(null);
    const section22Ref = useRef(null);
    const section23Ref = useRef(null);
    const section24Ref = useRef(null);
    const finalSectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target === section1Ref.current) {
                        setIsSection1Visible(entry.isIntersecting);
                    }
                    if (entry.target === section2Ref.current) {
                        setIsSection2Visible(entry.isIntersecting);
                    }
                    if (entry.target === section3Ref.current) {
                        setIsSection3Visible(entry.isIntersecting);
                    }
                    if (entry.target === section4Ref.current) {
                        setIsSection4Visible(entry.isIntersecting);
                    }
                    if (entry.target === section5Ref.current) {
                        setIsSection5Visible(entry.isIntersecting);
                    }
                    if (entry.target === section6Ref.current) {
                        setIsSection6Visible(entry.isIntersecting);
                    }
                    if (entry.target === section7Ref.current) {
                        setIsSection7Visible(entry.isIntersecting);
                    }
                    if (entry.target === section8Ref.current) {
                        setIsSection8Visible(entry.isIntersecting);
                    }
                    if (entry.target === section9Ref.current) {
                        setIsSection9Visible(entry.isIntersecting);
                    }
                    if (entry.target === section10Ref.current) {
                        setIsSection10Visible(entry.isIntersecting);
                    }
                    if (entry.target === section11Ref.current) {
                        setIsSection11Visible(entry.isIntersecting);
                    }
                    if (entry.target === section12Ref.current) {
                        setIsSection12Visible(entry.isIntersecting);
                    }
                    if (entry.target === section13Ref.current) {
                        setIsSection13Visible(entry.isIntersecting);
                    }
                    if (entry.target === section14Ref.current) {
                        setIsSection14Visible(entry.isIntersecting);
                    }
                    if (entry.target === section15Ref.current) {
                        setIsSection15Visible(entry.isIntersecting);
                    }
                    if (entry.target === section16Ref.current) {
                        setIsSection16Visible(entry.isIntersecting);
                    }
                    if (entry.target === section17Ref.current) {
                        setIsSection17Visible(entry.isIntersecting);
                    }
                    if (entry.target === section18Ref.current) {
                        setIsSection18Visible(entry.isIntersecting);
                    }
                    if (entry.target === section19Ref.current) {
                        setIsSection19Visible(entry.isIntersecting);
                    }
                    if (entry.target === section20Ref.current) {
                        setIsSection20Visible(entry.isIntersecting);
                    }
                    if (entry.target === section21Ref.current) {
                        setIsSection21Visible(entry.isIntersecting);
                    }
                    if (entry.target === section22Ref.current) {
                        setIsSection22Visible(entry.isIntersecting);
                    }
                    if (entry.target === section23Ref.current) {
                        setIsSection23Visible(entry.isIntersecting);
                    }
                    if (entry.target === section24Ref.current) {
                        setIsSection24Visible(entry.isIntersecting);
                    }
                    if (entry.target === finalSectionRef.current) {
                        setIsFinalSectionVisible(entry.isIntersecting);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (section1Ref.current) observer.observe(section1Ref.current);
        if (section2Ref.current) observer.observe(section2Ref.current);
        if (section3Ref.current) observer.observe(section3Ref.current);
        if (section4Ref.current) observer.observe(section4Ref.current);
        if (section5Ref.current) observer.observe(section5Ref.current);
        if (section6Ref.current) observer.observe(section6Ref.current);
        if (section7Ref.current) observer.observe(section7Ref.current);
        if (section8Ref.current) observer.observe(section8Ref.current);
        if (section9Ref.current) observer.observe(section9Ref.current);
        if (section10Ref.current) observer.observe(section10Ref.current);
        if (section11Ref.current) observer.observe(section11Ref.current);
        if (section12Ref.current) observer.observe(section12Ref.current);
        if (section13Ref.current) observer.observe(section13Ref.current);
        if (section14Ref.current) observer.observe(section14Ref.current);
        if (section15Ref.current) observer.observe(section15Ref.current);
        if (section16Ref.current) observer.observe(section16Ref.current);
        if (section17Ref.current) observer.observe(section17Ref.current);
        if (section18Ref.current) observer.observe(section18Ref.current);
        if (section19Ref.current) observer.observe(section19Ref.current);
        if (section20Ref.current) observer.observe(section20Ref.current);
        if (section21Ref.current) observer.observe(section21Ref.current);
        if (section22Ref.current) observer.observe(section22Ref.current);
        if (section23Ref.current) observer.observe(section23Ref.current);
        if (section24Ref.current) observer.observe(section24Ref.current);
        if (finalSectionRef.current) observer.observe(finalSectionRef.current);

        return () => {
            if (section1Ref.current) observer.unobserve(section1Ref.current);
            if (section2Ref.current) observer.unobserve(section2Ref.current);
            if (section3Ref.current) observer.unobserve(section3Ref.current);
            if (section4Ref.current) observer.unobserve(section4Ref.current);
            if (section5Ref.current) observer.unobserve(section5Ref.current);
            if (section6Ref.current) observer.unobserve(section6Ref.current);
            if (section7Ref.current) observer.unobserve(section7Ref.current);
            if (section8Ref.current) observer.unobserve(section8Ref.current);
            if (section9Ref.current) observer.unobserve(section9Ref.current);
            if (section10Ref.current) observer.unobserve(section10Ref.current);
            if (section11Ref.current) observer.unobserve(section11Ref.current);
            if (section12Ref.current) observer.unobserve(section12Ref.current);
            if (section13Ref.current) observer.unobserve(section13Ref.current);
            if (section14Ref.current) observer.unobserve(section14Ref.current);
            if (section15Ref.current) observer.unobserve(section15Ref.current);
            if (section16Ref.current) observer.unobserve(section16Ref.current);
            if (section17Ref.current) observer.unobserve(section17Ref.current);
            if (section18Ref.current) observer.unobserve(section18Ref.current);
            if (section19Ref.current) observer.unobserve(section19Ref.current);
            if (section20Ref.current) observer.unobserve(section20Ref.current);
            if (section21Ref.current) observer.unobserve(section21Ref.current);
            if (section22Ref.current) observer.unobserve(section22Ref.current);
            if (section23Ref.current) observer.unobserve(section23Ref.current);
            if (section24Ref.current) observer.unobserve(section24Ref.current);
            if (finalSectionRef.current) observer.unobserve(finalSectionRef.current);
        };
    }, []);

    return (
        <div className="overflow-x-hidden">
            {/* Agregar Animate.css */}
            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
            />

            {/* Primera sección */}
            <div 
                ref={section1Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection1Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Hola Brujita, espero que tengas un feliz año nuevo, quiero que sepas que eres lo mejor que me ha pasado este año ya que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen1.webp" alt="Primera imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Segunda sección - lado contrario con animación */}
            <div
                ref={section2Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection2Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen2.webp" alt="Segunda imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            No necesito explicar el por que, eres muy maravillosa y desde que no hablamos tus ocurrencias, tus mensajes de voz, tus videos randoms, todo eso (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Tercera sección */}
            <div 
                ref={section3Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection3Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            ¿Como puedo no hechar esas cosas de menos?, ¿Como?, ¿Como?, te extraño demasiado siento que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen3.webp" alt="Tercera imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Cuarta sección */}
            <div
                ref={section4Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection4Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen4.webp" alt="Cuarta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Me siento tan feliz al hablarte, me emociona recibir tus mensajes, aunque quizas solo me des un trato de amigos, siento que me complementas demasiado por que (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Quinta sección */}
            <div 
                ref={section5Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection5Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Me haz enseñado tantas cosas, me haz ayudado en tanto, aunque quizas ni te haz dado cuenta en que cosas, pero eso te haz convertido en la (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen5.webp" alt="Quinta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Sexta sección */}
            <div
                ref={section6Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection6Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen6.webp" alt="Sexta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            (Lee la imagen) ya que cada dia contigo es como vivir una aventura nueva, me encantaria vivirlas por siempre 
                        </h1>
                    </div>
                </div>
            </div>

            {/* Séptima sección */}
            <div 
                ref={section7Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection7Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Ahora mis dias son tan aburridos sin ti, extraño tanto tus locuras, tus mensajes, tus videos, todo de ti me hace falta ya que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen7.webp" alt="Séptima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Octava sección */}
            <div
                ref={section8Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection8Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen8.webp" alt="Octava imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Nose si pienses lo mismo de mi, si te he llegado a incomodar en algo, si te he llegado a aburrir, dare lo mejor de mi para no aburrierte, quiero hacer tanto las cosas bien que (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Novena sección */}
            <div 
                ref={section9Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection9Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Te puedo esperar por siempre, no me importa cuanto tiempo pase, yo estare aqui para ti, pero debo de admitir que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen9.webp" alt="Novena imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Décima sección */}
            <div
                ref={section10Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection10Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen10.webp" alt="Décima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            No puedo obligarte pero por favor no digas adios por que yo de tu vida (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Undécima sección */}
            <div 
                ref={section11Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection11Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Me pregunto (Lee la imagen) no encuentro una respuesta, tanto que deje de evitar mis inseguridades con el amor, ya que como sabes me alejaba apenas me gustaba alguien, a darte todo de mi sin miedo a nada
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen11.webp" alt="Undécima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Duodécima sección */}
            <div
                ref={section12Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection12Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen12.webp" alt="Duodécima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Aunque despues del concierto nunca mas nos hemos visto en persona y todo haya sido online he forjado (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Decimotercera sección */}
            <div 
                ref={section13Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection13Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            (Lee la imagen) por que con un simple hola tuyo soy capaz de pelearle una guerra a todo el mundo
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen13.webp" alt="Decimotercera imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Decimocuarta sección */}
            <div
                ref={section14Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection14Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen14.webp" alt="Decimocuarta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Ahora mi vida no es nada sin ti ya que (Lee la imagens)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Decimoquinta sección */}
            <div 
                ref={section15Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection15Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Quiero ser tu apoyo en todo, quiero pasar el dia junto a ti, quiero ser tu otra mitad y juntos (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen15.webp" alt="Decimoquinta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Decimosexta sección */}
            <div
                ref={section16Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection16Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen16.webp" alt="Decimosexta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Por eso no quiero sonar egocentrico ni narcisista pero (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>  

            {/* Decimoséptima sección */}
            <div 
                ref={section17Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection17Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Se la situacion en la que pasas y quisiera apoyarte demostrarte mi amor con acciones y no solo con palabras y me da miedo que te alejes (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen17.webp" alt="Decimoséptima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Decimoctava sección */}
            <div
                ref={section18Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection18Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen18.webp" alt="Decimoctava imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            (Lee la imagen) No solo por lo linda que eres si no por la persona que eres, por tu forma de ser, por tu personalidad, quiero que hereden todo de ti
                        </h1>
                    </div>
                </div>
            </div>

            {/* Decimonovena sección */}
            <div 
                ref={section19Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection19Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Pero apesar de la distancia que vivimos en estos momentos, mas que geografica, seria emocional quiero que sepas que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen19.webp" alt="Decimonovena imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vigésima sección */}
            <div
                ref={section20Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection20Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen20.webp" alt="Vigésima imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Y no quiero alejarme de ti, no quiero, no quiero, tengo muchas cosas que demostrate (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Vigesimoprimera sección */}
            <div 
                ref={section21Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection21Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Asi que te lo pido de favor no te alejes de mi por (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen21.webp" alt="Vigesimoprimera imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vigesimosegunda sección */}
            <div
                ref={section22Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection22Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen22.webp" alt="Vigesimosegunda imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Y desde que te conoci llevo (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Vigesimotercera sección */}
            <div 
                ref={section23Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                    isSection23Visible 
                        ? 'animate__animated animate__bounceInRight animate__slow' 
                        : 'animate__animated animate__bounceOutLeft animate__slow'
                }`}>
                    {/* Frase - Lado izquierdo, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Y con todo esto en resumen quiero que sepas que apesar de tus problemas familiares, personales, etc. Si me dices que te vaya a buscar siempre ire por que (Lee la imagen)
                        </h1>
                    </div>

                    {/* Imagen - Lado derecho, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen23.webp" alt="Vigesimotercera imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vigesimocuarta sección */}
            <div
                ref={section24Ref}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 ${
                        isSection24Visible 
                            ? 'animate__animated animate__bounceInLeft animate__slow' 
                            : 'animate__animated animate__bounceOutRight animate__slow'
                    }`}
                >
                    {/* Imagen - Lado izquierdo, 1/4 de la página */}
                    <div className="w-full md:w-1/4 flex items-center justify-center">
                        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                            <img src="spotify/Imagen24.webp" alt="Vigesimocuarta imagen" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>

                    {/* Frase - Lado derecho, 3/4 de la página */}
                    <div className="w-full md:w-3/4 flex items-center justify-center">
                        <h1 className="font-caveat font-bold text-white text-2xl md:text-3xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                            Perdon por esto, es que te quiero demostrar siempre mi amor y se que es cansado por eso (Lee la imagen)
                        </h1>
                    </div>
                </div>
            </div>

            {/* Sección final - Frase centrada en rojo */}
            <div
                ref={finalSectionRef}
                className="min-h-screen flex items-center justify-center px-4 py-4"
            >
                <div
                    className={`w-full flex items-center justify-center ${
                        isFinalSectionVisible 
                            ? 'animate__animated animate__zoomIn animate__slow' 
                            : 'opacity-0'
                    }`}
                >
                    <h1 className="font-caveat font-bold text-red-600 text-4xl md:text-6xl text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] leading-relaxed">
                        Si tu mundo esta roto, puedes entrar al mio, tambien esta roto, pero podemos crear uno perfecto juntos
                    </h1>
                </div>
            </div>
        </div>
    );
}
