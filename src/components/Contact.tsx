"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const res = await fetch("https://formspree.io/f/xkgnwkkl", {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" },
            });

            if (res.ok) {
                toast.success("Pesan berhasil dikirim");
                form.reset();
            } else {
                toast.error("Gagal mengirim pesan");
            }
        } catch (err) {
            toast.error("Terjadi kesalahan, coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-3">
                Get In{" "}
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Touch
                </span>
            </h2>
            <p className="text-center text-gray-300 mb-12">
                Mari berkolaborasi dan wujudkan ide digital Anda. Saya siap membantu
                proyek Anda berikutnya.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-6">
                    <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md">
                        <h3 className="text-lg font-semibold mb-4">Let's Connect</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                                    <i className="bi bi-envelope"></i>
                                </div>
                                <span>adjie.pangestu.dev@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                                    <i className="bi bi-telephone"></i>
                                </div>
                                <span>+62 857-4274-3654</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                                    <i className="bi bi-geo-alt"></i>
                                </div>
                                <span>Lampung, Indonesia</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md">
                        <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
                        <div className="flex gap-4 text-gray-300 text-xl">
                            <a
                                href="#"
                                className="hover:text-white transition"
                                aria-label="GitHub"
                            >
                                <i className="bi bi-github"></i>
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition"
                                aria-label="LinkedIn"
                            >
                                <i className="bi bi-linkedin"></i>
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition"
                                aria-label="Twitter"
                            >
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a
                                href="https://www.instagram.com/adjie_pangestu01/"
                                target="__blank"
                                className="hover:text-white transition"
                                aria-label="Instagram"
                            >
                                <i className="bi bi-instagram"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md flex flex-col gap-4"
                >
                    <h3 className="text-lg font-semibold mb-2">Send Message</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Nama Lengkap"
                            className="p-3 rounded-lg bg-white/10 border border-white/10 focus:border-purple-400 focus:outline-none text-sm"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            className="p-3 rounded-lg bg-white/10 border border-white/10 focus:border-purple-400 focus:outline-none text-sm"
                            required
                        />
                    </div>
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        className="p-3 rounded-lg bg-white/10 border border-white/10 focus:border-purple-400 focus:outline-none text-sm"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Pesan Anda..."
                        maxLength={500}
                        className="p-3 rounded-lg bg-white/10 border border-white/10 focus:border-purple-400 focus:outline-none h-32 text-sm"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 cursor-pointer transition flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? "Mengirim..." : <><i className="bi bi-send"></i> Kirim Pesan</>}
                    </button>
                </form>
            </div>
        </section>
    );
}
