export default function About() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h2 className="text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">About Me</h2>

            {/* Bio Section */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl mb-12 shadow-lg">
                <p className="text-lg text-gray-300 leading-relaxed">
                    I am a passionate Fullstack Developer with a strong foundation in Computer Science.
                    I specialize in building efficient, scalable, and user-friendly web applications.
                    With experience in both frontend and backend technologies, I enjoy solving complex problems
                    and turning ideas into reality.
                </p>
            </div>

            {/* Experience Section */}
            <div className="mb-12">
                <h3 className="text-2xl font-bold mb-8 flex items-center text-blue-400">
                    <span className="w-8 h-1 bg-blue-500 rounded-full mr-4"></span>
                    Experience
                </h3>

                <div className="relative border-l-2 border-white/10 ml-4 space-y-12">
                    {/* Experience Item 1 */}
                    <div className="relative pl-8">
                        <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></span>

                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                                <h4 className="text-xl font-bold text-white">Junior Programmer</h4>
                                <span className="text-sm font-mono text-cyan-300 bg-cyan-900/30 px-3 py-1 rounded-full border border-cyan-500/30">Contract</span>
                            </div>
                            <h5 className="text-blue-400 font-medium mb-1">PT. Globalindo Intimates</h5>
                            <span className="text-sm text-gray-400 block mb-4">Klaten, Central Java | Dec 2025 – Present</span>
                            <p className="text-gray-300 leading-relaxed">
                                Contribute to maintaining critical business systems and developing new features using React.js and Node.js.
                                Responsibilities include system maintenance, bug fixing, performance optimization, and building full-stack projects.
                            </p>
                        </div>
                    </div>

                    {/* Experience Item 2 */}
                    <div className="relative pl-8">
                        <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600 border-2 border-gray-900"></span>

                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                                <h4 className="text-xl font-bold text-white">Junior Programmer (Intern)</h4>
                                <span className="text-sm font-mono text-gray-400 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">Internship</span>
                            </div>
                            <h5 className="text-blue-400 font-medium mb-1">PT. Globalindo Intimates</h5>
                            <span className="text-sm text-gray-400 block mb-4">Klaten, Central Java | Oct 2025 – Nov 2025</span>
                            <p className="text-gray-300 leading-relaxed">
                                Worked on the company website as a full-stack developer (React.js, Vite, Tailwind CSS, Node.js, MongoDB).
                                Built reusable components, optimized performance, and implemented RESTful APIs.
                            </p>
                        </div>
                    </div>

                    {/* Experience Item 3 */}
                    <div className="relative pl-8">
                        <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600 border-2 border-gray-900"></span>

                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition">
                            <h4 className="text-xl font-bold text-white mb-1">Fullstack Developer</h4>
                            <h5 className="text-blue-400 font-medium mb-1">Destination Rec. System</h5>
                            <span className="text-sm text-gray-400 block mb-4">Magelang Regency | Aug 2024 – July 2025</span>
                            <p className="text-gray-300 leading-relaxed">
                                Developed a graph-based recommendation system using Python, Streamlit, MySQL, and Neo4j.
                                Achieved high relevance (100% HitRate) using Random Walk with Restart.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Education Section */}
            <div className="mb-12">
                <h3 className="text-2xl font-bold mb-8 flex items-center text-blue-400">
                    <span className="w-8 h-1 bg-blue-500 rounded-full mr-4"></span>
                    Education
                </h3>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-lg">
                    <h4 className="text-xl font-bold text-white">Bachelor of Computer Science</h4>
                    <span className="text-blue-400 block mb-2">Universitas Amikom Yogyakarta | 2021 - 2025</span>
                    <p className="text-gray-300">GPA: 3.40 / 4.00</p>
                </div>
            </div>

        </div>
    );
}
