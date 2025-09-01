"use client";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function Hero() {
    const [text] = useTypewriter({
        words: ["UI/UX Designer", "Frontend Developer", "Full Stack Developer"],
        loop: true,
        delaySpeed: 2000,
    });

    return (
        <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
                Hi, I'm{" "}
                <span
                    className="bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 
                    bg-clip-text text-transparent animate-shiny"
                >
                    Adjie
                </span>

            </h1>

            <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
                {text} <Cursor />
            </h2>

            <p className="max-w-2xl text-white mb-8">
                Saya mengembangkan aplikasi web modern yang mengutamakan user <br /> experience dan performa optimal.
                Mari wujudkan ide digital Anda <br /> menjadi kenyataan.
            </p>

            <div className="flex gap-4">
                <a
                    href="#projects"
                    className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
                >
                    Lihat Portfolio →
                </a>
                <a
                    href="#contact"
                    className="px-6 py-3 border border-purple-400 rounded-lg hover:bg-purple-400 hover:text-black transition"
                >
                    Hubungi Saya
                </a>
            </div>
        </section>
    );
}
