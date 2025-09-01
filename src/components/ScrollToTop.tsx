"use client";
import { useEffect, useState } from "react";
import { HiArrowUp } from "react-icons/hi";

export default function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setVisible(window.scrollY > 300);
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-6 right-6 p-3 rounded-full bg-purple-600 cursor-pointer text-white shadow-lg transition-all duration-300 hover:bg-purple-700 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
        >
            <HiArrowUp
                className="text-2xl transform transition-transform duration-300 hover:-translate-y-1"
            />
        </button>
    );
}
