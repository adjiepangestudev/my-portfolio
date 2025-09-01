import Image from "next/image";

export default function About() {
    const skills = [
        "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Angular",
        "Node.js", "Express", "Django", "Spring Boot", "MongoDB",
        "PostgreSQL", "MySQL", "Redis", "Docker", "Dart", "AWS", "Vercel",
        "Git", "C#", "Figma", "Adobe XD", "PHP", "Laravel"
    ];

    return (
        <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">
                About <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Me</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

                <div className="flex flex-col gap-6 pt-[145px]">
                    <div className="bg-white/10 border border-white/10 backdrop-blur-md rounded-xl p-8 shadow transition-transform transform hover:-translate-y-2 duration-300">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-tr from-purple-400 to-blue-400 flex items-center justify-center mb-4">
                                <Image
                                    src="/adjiee.png"   
                                    alt="Profile"
                                    width={200}     
                                    height={200}
                                    quality={100}   
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-semibold">Adjie Pangestu</h3>
                            <p className="text-purple-300">Full Stack Developer</p>
                            <p className="text-gray-300 mt-4">
                                Dengan pengalaman 3+ tahun dalam pengembangan web, saya berfokus pada pembuatan aplikasi
                                yang tidak hanya fungsional tetapi juga memberikan user experience yang luar biasa.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md transition-transform transform hover:-translate-y-2 duration-300">
                            <p className="text-3xl font-bold text-purple-400">60+</p>
                            <p className="text-gray-300">Projects</p>
                        </div>
                        <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md transition-transform transform hover:-translate-y-2 duration-300">
                            <p className="text-3xl font-bold text-[#60a5fa]">3+</p>
                            <p className="text-gray-300">Years</p>
                        </div>
                        <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md transition-transform transform hover:-translate-y-2 duration-300">
                            <p className="text-3xl font-bold text-purple-400">10+</p>
                            <p className="text-gray-300">Clients</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="bg-white/10 border border-white/10 p-8 rounded-xl backdrop-blur-md shadow transition-transform transform hover:-translate-y-2 duration-300">
                        <h3 className="text-lg font-semibold mb-6">Skills & Technologies</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {skills.map((s, i) => (
                                <div
                                    key={i}
                                    className="px-4 py-2 text-sm text-center text-gray-200 border border-white/10 bg-transparent hover:bg-white/10 transition cursor-pointer"
                                >
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/10 border border-white/10 p-6 rounded-xl backdrop-blur-md transition-transform transform hover:-translate-y-2 duration-300">
                        <h3 className="text-lg font-semibold mb-4">What I Do</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 p-4 flex items-center justify-center rounded-md bg-purple-500/20 text-purple-400 text-sm">
                                    <i className="bi bi-code-slash"></i>
                                </div>
                                <span>
                                    <span className="text-purple-400 font-semibold text-sm">Frontend Development</span><br /> 
                                    <span className="text-xs">React, Vue, Angular dengan fokus pada UI/UX menarik</span>
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 p-4 flex items-center justify-center rounded-md bg-[#3a3d77] text-[#588edd] text-sm">
                                    <i className="bi bi-hdd-stack"></i>
                                </div>
                                <span>
                                    <span className="text-[#588edd] font-semibold text-sm">Backend Development</span><br /> 
                                    <span className="text-xs">Node.js, Python, Java dan php untuk sistem robust dan scalable</span>  
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-6 h-6 p-4 flex items-center justify-center rounded-md bg-purple-500/20 text-purple-400 text-sm">
                                    <i className="bi bi-database"></i>
                                </div>
                                <span>
                                    <span className="text-purple-400 font-semibold text-sm">Database Design</span><br />
                                    <span className="text-xs">MongoDB, PostgreSQL, MySQL dengan optimisasi performa</span>  
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}
