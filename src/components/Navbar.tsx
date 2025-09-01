"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const sections = ["home", "about", "projects", "contact"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("home");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (open) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
    }, [open]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { threshold: 0.3 }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out
        ${active !== "home" || scrolled || open
                    ? "bg-black/50 backdrop-blur-md shadow-lg"
                    : "bg-transparent"}`}
        >
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                <h1 className="text-xl font-bold">Portfolio</h1>

                <div className="hidden md:flex gap-6">
                    {sections.map((id) => (
                        <Link
                            key={id}
                            href={`#${id}`}
                            className={`transition-colors duration-300 ${active === id
                                    ? "text-purple-400 font-semibold"
                                    : "text-white hover:text-purple-400"
                                }`}
                        >
                            {id.charAt(0).toUpperCase() + id.slice(1)}
                        </Link>
                    ))}
                </div>

                <button
                    className="md:hidden text-3xl text-white"
                    onClick={() => setOpen(true)}
                >
                    <HiMenuAlt3 />
                </button>
            </div>

            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 md:hidden
          ${open ? "opacity-100 visible z-40" : "opacity-0 invisible"}`}
                onClick={() => setOpen(false)}
            ></div>

            <div
                className={`fixed top-0 right-0 h-screen w-64 bg-black/90 backdrop-blur-md shadow-lg overflow-y-auto transform transition-transform duration-500 z-50
          ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                <button
                    className="absolute top-5 right-5 text-3xl text-white"
                    onClick={() => setOpen(false)}
                >
                    <HiX />
                </button>

                <div className="flex flex-col items-start gap-6 mt-20 px-6 pb-10">
                    {sections.map((id) => (
                        <Link
                            key={id}
                            href={`#${id}`}
                            className={`block text-lg transition-colors duration-300 ${active === id
                                    ? "text-purple-400 font-semibold"
                                    : "text-white hover:text-purple-400"
                                }`}
                            onClick={() => setOpen(false)} 
                        >
                            {id.charAt(0).toUpperCase() + id.slice(1)}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
