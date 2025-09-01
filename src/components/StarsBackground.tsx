"use client";
import { useEffect, useRef } from "react";

export default function StarsBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createStars(); 
        }

        // ⭐ Stars
        let stars: { x: number; y: number; r: number; dx: number; dy: number }[] =
            [];

        function createStars() {
            const starDensity = 0.00015; 
            const starCount = Math.floor(canvas.width * canvas.height * starDensity);
            stars = Array.from({ length: starCount }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.2,
                dx: (Math.random() - 0.5) * 0.2,
                dy: (Math.random() - 0.5) * 0.2,
            }));
        }

        // ☄️ Comets
        type Comet = {
            x: number;
            y: number;
            length: number;
            speed: number;
            opacity: number;
            dirX: number;
            dirY: number;
        };
        let comets: Comet[] = [];

        function createComet() {
            const comet: Comet = {
                x: Math.random() * canvas.width, 
                y: -50,
                length: 100 + Math.random() * 100,
                speed: 2 + Math.random() * 3,
                opacity: 0.8,
                dirX: Math.random() > 0.5 ? -1 : 1,
                dirY: 1,
            };
            comets.push(comet);
        }

        const cometInterval = setInterval(() => {
            if (comets.length < 5) createComet();
        }, 3000);

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            stars.forEach((s) => {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255,255,255,0.8)";
                ctx.fill();

                s.x += s.dx;
                s.y += s.dy;
                if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
                if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
            });

            comets.forEach((c, index) => {
                ctx.beginPath();
                const gradient = ctx.createLinearGradient(
                    c.x,
                    c.y,
                    c.x - c.length * c.dirX,
                    c.y - c.length * c.dirY
                );
                gradient.addColorStop(0, `rgba(255,255,255,${c.opacity})`);
                gradient.addColorStop(1, "rgba(255,255,255,0)");
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2;
                ctx.moveTo(c.x, c.y);
                ctx.lineTo(c.x - c.length * c.dirX, c.y - c.length * c.dirY);
                ctx.stroke();

                c.x += c.speed * c.dirX;
                c.y += c.speed * c.dirY;
                c.opacity -= 0.003;

                if (
                    c.x < -200 ||
                    c.x > canvas.width + 200 ||
                    c.y > canvas.height + 200 ||
                    c.opacity <= 0
                ) {
                    comets.splice(index, 1);
                }
            });

            requestAnimationFrame(animate);
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        animate();

        return () => {
            clearInterval(cometInterval);
            window.removeEventListener("resize", resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-purple-900 to-blue-900"
        />
    );
}
