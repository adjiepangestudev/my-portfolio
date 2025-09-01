"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const categories = ["All", "Web Development", "Web Application", "Frontend"];

const projects = [
    {
        title: "Point Of Sales KASIR",
        desc: "Aplikasi POS KASIR modern dengan fitur lengkap seperti keranjang belanja, dan dashboard yang komprehensif.",
        image: "/POS_SATU.png",
        tags: ["Laravel", "Livewire", "MySQL", "Bootstrap 5"],
        demo: "#",
        code: "#",
        category: "Web Development",
    },
    {
        title: "Topup game",
        desc: "Platform topup games dengan UI yang interaktif dan responsive, Payment Gateway melalui berbagai metode (e-wallet, transfer, QRIS), dan Proses instan.",
        image: "/atopup.png",
        tags: ["Next.js", "Tailwindcss", "MySQL"],
        demo: "#",
        code: "#",
        category: "Web Development",
    },
    {
        title: "PPOB panel",
        desc: "Platform pembayaran tagihan online dengan fitur lengkap untuk mendukung kebutuhan transaksi digital masyarakat.",
        image: "/ppob.png",
        tags: ["Laravel", "Livewire", "Tailwindcss", "MySQL"],
        demo: "#",
        code: "#",
        category: "Web Development",
    },
    {
        title: "Portfolio",
        desc: "Website personal responsif dengan desain modern, animasi interaktif, navigasi smooth, dan showcase project profesional.",
        image: "/porto1.png",
        tags: ["HTML", "CSS", "JavaScript"],
        demo: "https://djiedevtech.netlify.app/",
        code: "#",
        category: "Frontend",
    },
    {
        title: "E-Presensi",
        desc: "Aplikasi absensi online dengan face recognition & GPS, memudahkan pencatatan kehadiran secara cepat dan akurat.",
        image: "/20.png",
        tags: ["Laravel", "Bootstrap 5", "MySQL"],
        demo: "https://djiedevtech.netlify.app/",
        code: "#",
        category: "Web Application",
    },
    {
        title: "Investment",
        desc: "Platform investasi online dengan fitur deposit, withdrawal, pembelian produk, referral system, dan laporan profit real-time.",
        image: "/19.png",
        tags: ["Laravel", "Livewire", "MySQL", "Bootstrap 5"],
        demo: "https://djiedevtech.netlify.app/",
        code: "#",
        category: "Web Application",
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15, 
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

export default function Projects() {
    const [selected, setSelected] = useState("All");

    const filtered =
        selected === "All" ? projects : projects.filter((p) => p.category === selected);

    return (
        <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">
                My{" "}
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Projects
                </span>
            </h2>
            <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
                Berikut adalah koleksi proyek-proyek yang telah saya kerjakan dengan
                berbagai teknologi modern.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map((c, i) => (
                    <button
                        key={i}
                        onClick={() => setSelected(c)}
                        className={`px-4 py-2 rounded-full cursor-pointer text-sm border ${selected === c
                                ? "bg-purple-600 text-white border-purple-600"
                                : "border-gray-500 text-gray-300 hover:bg-white/10"
                            } transition`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                key={selected} 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {filtered.length === 0 ? (
                    <div className="col-span-full text-center text-gray-400">
                        No projects found
                    </div>
                ) : (
                    filtered.map((p) => (
                        <motion.div
                            key={p.title}
                            variants={item}
                            className="bg-white/8 hover:bg-white/15 border border-white/10 rounded-xl overflow-hidden shadow 
              transition-transform transform hover:-translate-y-2 duration-300"
                        >
                            <div className="relative overflow-hidden">
                                <Image
                                    src={p.image}
                                    alt={p.title}
                                    width={800}
                                    height={500}
                                    className="h-48 w-full object-cover transform transition duration-500 ease-in-out hover:scale-110"
                                />
                                <span className="absolute top-3 right-3 bg-purple-600 text-xs px-3 py-1 rounded-full">
                                    {p.category}
                                </span>
                            </div>

                            <div className="p-5">
                                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                                <p className="text-gray-300 text-sm mb-3">{p.desc}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {p.tags.map((t, i2) => (
                                        <span
                                            key={i2}
                                            className="px-2 py-1 text-xs border border-purple-400/40 rounded"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <a
                                        href={p.demo}
                                        target="__blank"
                                        className="flex-1 text-center px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 transition"
                                    >
                                        <i className="bi bi-box-arrow-up-right mr-2"></i>
                                        Demo
                                    </a>
                                    <a
                                        href={p.code}
                                        className="flex-1 text-center px-4 py-2 rounded-md border border-purple-400 hover:bg-purple-500/20 transition"
                                    >
                                        <i className="bi bi-github mr-2"></i>
                                        Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </motion.div>
        </section>
    );
}
