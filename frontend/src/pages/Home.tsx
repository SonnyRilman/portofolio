// Import section components
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
    return (
        <div className="min-h-screen">
            {/* HERO SECTION */}
            <section id="home" className="relative min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 md:py-16 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"></div>

                {/* Animated Blue Smoke Effects */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute top-40 right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
                    <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-cyan-500/25 rounded-full blur-3xl animate-float animation-delay-4000"></div>
                    <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl animate-float animation-delay-600"></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl animate-float animation-delay-200"></div>
                </div>

                {/* Animated SVG Pattern Overlay */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="hero-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                                <circle cx="25" cy="25" r="2" fill="#60a5fa" opacity="0.5">
                                    <animate attributeName="r" values="2;3;2" dur="4s" repeatCount="indefinite" />
                                </circle>
                                <circle cx="75" cy="75" r="2" fill="#a78bfa" opacity="0.5">
                                    <animate attributeName="r" values="2;3;2" dur="5s" repeatCount="indefinite" />
                                </circle>
                                <path d="M 50 0 L 50 100" stroke="#3b82f6" strokeWidth="0.5" opacity="0.3" />
                                <path d="M 0 50 L 100 50" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.3" />
                                <polygon points="10,10 20,10 15,20" fill="#06b6d4" opacity="0.3">
                                    <animateTransform attributeName="transform" type="rotate" from="0 15 13" to="360 15 13" dur="20s" repeatCount="indefinite" />
                                </polygon>
                                <polygon points="80,80 90,80 85,90" fill="#ec4899" opacity="0.3">
                                    <animateTransform attributeName="transform" type="rotate" from="0 85 83" to="360 85 83" dur="15s" repeatCount="indefinite" />
                                </polygon>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#hero-pattern)" />
                    </svg>
                </div>

                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        {/* Left: Text Content */}
                        <div className="text-left space-y-6 sm:space-y-8 lg:pr-8">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 animate-fadeInUp">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <span className="text-white/90 font-medium text-xs sm:text-sm">Available for opportunities</span>
                            </div>

                            {/* Main Heading */}
                            <div className="animate-fadeInUp animation-delay-200">
                                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4">
                                    <span className="text-white block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">Hi, I'm</span>
                                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text block">
                                        Albertus Sony
                                    </span>
                                    <span className="text-white block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2">
                                        Setiawan Rilman
                                    </span>
                                </h1>
                                <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed mt-6">
                                    Fullstack Developer passionate about building efficient, scalable, and user-friendly web applications
                                </p>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp animation-delay-400">
                                <a
                                    href="#projects"
                                    className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-sm sm:text-base transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/30 text-center"
                                >
                                    View My Work
                                </a>
                                <a
                                    href="#contact"
                                    className="px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-bold text-sm sm:text-base border border-white/20 transition-all duration-300 hover:bg-white/20 text-center"
                                >
                                    Let's Talk
                                </a>
                            </div>



                            {/* Social Links - Modern Icons */}
                            <div className="flex gap-4 sm:gap-6 animate-fadeInUp animation-delay-600">
                                <a href="https://linkedin.com/in/albertus-sony-setiawan-rilman-35a44235a" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600/20 backdrop-blur-md rounded-xl flex items-center justify-center text-blue-400 hover:bg-blue-600/30 hover:scale-110 transition-all border border-blue-500/30 text-lg sm:text-xl">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                </a>
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600/20 backdrop-blur-md rounded-xl flex items-center justify-center text-purple-400 hover:bg-purple-600/30 hover:scale-110 transition-all border border-purple-500/30 text-lg sm:text-xl">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                </a>
                                <a href="mailto:rilmansonny@gmail.com" className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-600/20 backdrop-blur-md rounded-xl flex items-center justify-center text-pink-400 hover:bg-pink-600/30 hover:scale-110 transition-all border border-pink-500/30 text-lg sm:text-xl">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Right: Profile Photo - Elegant Card with Modern Floating Icons */}
                        <div className="flex justify-center lg:justify-end animate-fadeInUp animation-delay-300">
                            <div className="relative">
                                {/* Floating Modern Tech Icons */}

                                {/* Node.js Icon - Top Right */}
                                <div className="absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg animate-float animation-delay-200 z-20">
                                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.275-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" /></svg>
                                </div>

                                {/* React Icon - Bottom Left */}
                                <div className="absolute -bottom-6 -left-8 w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg animate-float animation-delay-400 z-20">
                                    <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 0 1-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9c-.6 0-1.17 0-1.71.03-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47.54.03 1.11.03 1.71.03.6 0 1.17 0 1.71-.03.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7.52.59 1.03 1.23 1.51 1.9.82.08 1.63.2 2.4.36.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63 2.54.75 4.37 1.99 4.37 3.68s-1.83 2.93-4.37 3.68c.62 2.58.46 4.79-1.01 5.63-1.46.84-3.45-.12-5.37-1.95-1.92 1.83-3.91 2.79-5.38 1.95-1.46-.84-1.62-3.05-1-5.63-2.54-.75-4.37-1.99-4.37-3.68s1.83-2.93 4.37-3.68c-.62-2.58-.46-4.79 1-5.63 1.47-.84 3.46.12 5.38 1.95 1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26 2.1-.63 3.28-1.53 3.28-2.26s-1.18-1.63-3.28-2.26c-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26-2.1.63-3.28 1.53-3.28 2.26s1.18 1.63 3.28 2.26c.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51m-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7.64-.35.83-1.82.32-3.96-.77.16-1.58.28-2.4.36-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16.07.28.18.57.29.86l.29-.51m2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a22.7 22.7 0 0 1 2.4-.36c.48-.67.99-1.31 1.51-1.9z" /></svg>
                                </div>

                                {/* Elegant Card Container */}
                                <div className="relative group">
                                    {/* Gradient Border Effect */}
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient"></div>

                                    {/* Card */}
                                    <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-2 border border-white/10">
                                        {/* Photo */}
                                        <div className="relative overflow-hidden rounded-xl">
                                            <img
                                                src="/images/profile/porto.jfif"
                                                alt="Albertus Sony Setiawan Rilman"
                                                className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[500px] object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                onError={(e) => {
                                                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzJhNGFhZiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE1MCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkE8L3RleHQ+PC9zdmc+';
                                                }}
                                            />
                                            {/* Overlay gradient on hover */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-bounce">
                    <span className="text-white/60 text-sm">Scroll Down</span>
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-3 bg-white/60 rounded-full"></div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION - Keeping inline for now, will extract later */}
            <section id="about" className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-black/30 backdrop-blur-sm">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-4xl sm:text-5xl font-black mb-3 md:mb-4">
                            <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                                About Me
                            </span>
                        </h2>
                        <p className="text-gray-400 text-base sm:text-lg">Get to know me better</p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 md:p-10 rounded-2xl mb-10 md:mb-12 shadow-lg max-w-4xl mx-auto">
                        <p className="text-base sm:text-lg text-gray-300 leading-relaxed text-center">
                            Recent graduate of Sanata Dharma University, majoring in Informatics, with experience as a Fullstack Developer and Web Developer.
                            Actively involved in student organizations as a member of the Communication and Information Division at the Student Executive Board
                            of the Faculty of Science and Technology, and experienced as a Teaching Assistant. Possesses knowledge in web development,
                            information systems, and SAP through the SAP01–SAP Overview certification. Strong interest in system development, data analysis,
                            and exploring new technologies. Recognized for being <span className="text-blue-400 font-semibold">detail-oriented</span>,
                            <span className="text-purple-400 font-semibold">quick to learn</span>,
                            <span className="text-blue-400 font-semibold">problem-solving</span>, and effective in team collaboration to deliver impactful digital solutions.
                        </p>
                    </div>

                    {/* EXPERIENCE */}
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Work Experience
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="space-y-6 mb-12 md:mb-16">
                            <div className="group relative bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent backdrop-blur-md border border-blue-500/20 p-6 sm:p-8 rounded-2xl hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 overflow-hidden">
                                {/* Animated background gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-purple-600/5 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                {/* Icon */}
                                <div className="relative flex items-start gap-4 mb-4">
                                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl sm:text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                                        💼
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="text-lg sm:text-xl font-bold text-white">Junior Programmer - Contract</h4>
                                            <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 text-green-300 text-xs rounded-full">Current</span>
                                        </div>
                                        <h5 className="text-blue-400 font-semibold mb-1 text-sm sm:text-base">PT. Globalindo Intimates</h5>
                                        <span className="text-xs sm:text-sm text-gray-400 block">📍 Klaten, Central Java · 📅 Des 2025 – Present · ⏱️ 2 months</span>
                                    </div>
                                </div>

                                <ul className="relative text-sm sm:text-base text-gray-300 leading-relaxed space-y-2">
                                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">⚙️</span> Maintaining and optimizing existing systems to ensure smooth operations</li>
                                    <li className="flex items-start gap-2"><span className="text-purple-400 mt-1">🐛</span> Identifying and fixing bugs to improve system stability and performance</li>
                                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">🚀</span> Enhancing system performance through code optimization and best practices</li>
                                    <li className="flex items-start gap-2"><span className="text-purple-400 mt-1">💻</span> Developing full-stack projects using modern web technologies</li>
                                </ul>
                            </div>

                            <div className="group relative bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-transparent backdrop-blur-md border border-purple-500/20 p-6 sm:p-8 rounded-2xl hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 overflow-hidden">
                                {/* Animated background gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-blue-600/5 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                {/* Icon */}
                                <div className="relative flex items-start gap-4 mb-4">
                                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl sm:text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                                        🎓
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-lg sm:text-xl font-bold text-white mb-1">Junior Programmer - Internship</h4>
                                        <h5 className="text-purple-400 font-semibold mb-1 text-sm sm:text-base">PT. Globalindo Intimates</h5>
                                        <span className="text-xs sm:text-sm text-gray-400 block">📍 Klaten, Central Java · 📅 Okt 2025 – Nov 2025 · ⏱️ 2 months</span>
                                    </div>
                                </div>

                                <ul className="relative text-sm sm:text-base text-gray-300 leading-relaxed space-y-2">
                                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">⚛️</span> Developed company website using React.js, Vite, and Tailwind CSS</li>
                                    <li className="flex items-start gap-2"><span className="text-purple-400 mt-1">🔧</span> Built backend services with Node.js and MongoDB</li>
                                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">🤝</span> Collaborated with team to deliver responsive and modern web solutions</li>
                                </ul>
                            </div>
                        </div>

                        {/* EDUCATION */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Education
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="group relative bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-transparent backdrop-blur-md border border-cyan-500/20 p-6 sm:p-8 rounded-2xl hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 max-w-4xl mx-auto mb-12 md:mb-16 overflow-hidden">
                            {/* Animated background */}
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 via-blue-600/5 to-cyan-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative flex items-start gap-4">
                                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-3xl sm:text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                                    🎓
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-xl sm:text-2xl font-bold text-white mb-1">Bachelor of Computer Science</h4>
                                    <h5 className="text-cyan-400 font-semibold mb-2 text-base sm:text-lg">Informatics Engineering</h5>
                                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-400">
                                        <span className="flex items-center gap-1">🏫 Universitas Sanata Dharma</span>
                                        <span className="flex items-center gap-1">📍 Yogyakarta</span>
                                        <span className="flex items-center gap-1">📅 2021 – 2025</span>
                                        <span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 rounded-full">GPA 3.4/4.0</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ACHIEVEMENTS */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Achievements
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-12 md:mb-16">
                            <div className="group relative bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-transparent backdrop-blur-md border border-yellow-500/20 p-6 sm:p-8 rounded-2xl hover:scale-[1.05] hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/0 via-orange-600/5 to-yellow-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative flex items-start gap-4">
                                    <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center text-3xl sm:text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                                        🥉
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-lg sm:text-xl font-bold text-white mb-1">3rd Place</h4>
                                        <p className="text-sm sm:text-base text-gray-300">IT Days 2024 Web Dev Competition</p>
                                        <span className="inline-block mt-2 px-2 py-0.5 bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 text-xs rounded-full">Sanata Dharma University</span>
                                    </div>
                                </div>
                            </div>
                            <div className="group relative bg-gradient-to-br from-amber-500/10 via-yellow-500/10 to-transparent backdrop-blur-md border border-amber-500/20 p-6 sm:p-8 rounded-2xl hover:scale-[1.05] hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-amber-600/0 via-yellow-600/5 to-amber-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative flex items-start gap-4">
                                    <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center text-3xl sm:text-4xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                                        🏆
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-lg sm:text-xl font-bold text-white mb-1">Finalist</h4>
                                        <p className="text-sm sm:text-base text-gray-300">Gemastik XVII 2024</p>
                                        <span className="inline-block mt-2 px-2 py-0.5 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs rounded-full">National Competition</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CERTIFICATIONS */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Certifications
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto mb-12 md:mb-16">
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl sm:text-3xl">📜</span>
                                    <div>
                                        <h4 className="text-sm sm:text-base font-bold text-white mb-1">SAP01 - SAP Overview</h4>
                                        <p className="text-xs sm:text-sm text-gray-400">SAP Course · June 2025</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl sm:text-3xl">🎓</span>
                                    <div>
                                        <h4 className="text-sm sm:text-base font-bold text-white mb-1">Grow with Google Program</h4>
                                        <p className="text-xs sm:text-sm text-gray-400">Google · 2024</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl sm:text-3xl">👨‍🏫</span>
                                    <div>
                                        <h4 className="text-sm sm:text-base font-bold text-white mb-1">Teaching Assistant</h4>
                                        <p className="text-xs sm:text-sm text-gray-400">Sanata Dharma University · 2024</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ORGANIZATIONS */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Organizations
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition max-w-4xl mx-auto mb-12 md:mb-16">
                            <h4 className="text-lg sm:text-xl font-bold text-white mb-1">Media Communication and Information</h4>
                            <h5 className="text-blue-400 font-medium mb-1 text-sm sm:text-base">Student Executive Board, Faculty of Science and Technology</h5>
                            <span className="text-xs sm:text-sm text-gray-400 block mb-3 sm:mb-4">December 2021 – December 2022</span>
                            <ul className="text-sm sm:text-base text-gray-300 leading-relaxed list-disc list-inside space-y-1">
                                <li>Prepared content for Instagram feeds and documented various faculty activities</li>
                                <li>Edited videos and photos for six faculty work programs</li>
                                <li>Coordinated with Governor and Media Coordinator for smooth documentation</li>
                                <li>Managed all documentation related to the Faculty of Science and Technology</li>
                            </ul>
                        </div>

                        {/* VOLUNTEER EXPERIENCE */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Volunteer Experience
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="space-y-6 max-w-4xl mx-auto mb-12 md:mb-16">
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <h4 className="text-lg sm:text-xl font-bold text-white mb-1">Community Service Program (KKN)</h4>
                                <h5 className="text-blue-400 font-medium mb-1 text-sm sm:text-base">Bungmanis Village Website Development</h5>
                                <span className="text-xs sm:text-sm text-gray-400 block mb-3 sm:mb-4">Gunungkidul Regency · June 2024 – July 2024</span>
                                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Developed a village information website for Bungmanis Village as part of community service program.
                                    Created a digital platform for village profiles, local potential, and public services. Enhanced transparency
                                    and accessibility of village data for residents.
                                </p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <h4 className="text-lg sm:text-xl font-bold text-white mb-1">Data Entry Volunteer</h4>
                                <h5 className="text-blue-400 font-medium mb-1 text-sm sm:text-base">Badan Kependudukan dan Keluarga Berencana Nasional (BKKBN)</h5>
                                <span className="text-xs sm:text-sm text-gray-400 block mb-3 sm:mb-4">Papua · July 2023 – February 2024</span>
                                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Collaborated in a 4-member team to input and update Family Card (KK) data into the PK-23 web-based system,
                                    handling more than 1,500 Family Cards from Papua's highland region. Conducted data verification and validation
                                    to ensure accuracy and consistency for program planning by the BKKBN Papua regional office.
                                </p>
                            </div>
                        </div>

                        {/* SKILLS */}
                        <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 flex items-center justify-center text-blue-400">
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full mr-3 sm:mr-4"></span>
                            Additional Skills
                            <span className="w-8 sm:w-12 h-1 bg-blue-500 rounded-full ml-3 sm:ml-4"></span>
                        </h3>

                        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <h4 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <span>💡</span> Soft Skills
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {['Teamwork', 'Communicative', 'Quick Learner', 'Attention to Detail', 'Problem Solving', 'Critical Thinking'].map((skill) => (
                                        <span key={skill} className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs sm:text-sm rounded-full">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl hover:bg-white/10 transition">
                                <h4 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <span>🌐</span> Languages
                                </h4>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm sm:text-base text-gray-300">Indonesian</span>
                                            <span className="text-xs sm:text-sm text-blue-400 font-semibold">Native</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2">
                                            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm sm:text-base text-gray-300">English</span>
                                            <span className="text-xs sm:text-sm text-blue-400 font-semibold">Intermediate</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2">
                                            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION COMPONENTS */}
            <SkillsSection />
            <ProjectsSection />
            <CertificationsSection />
            <ContactSection />
        </div>
    );
}
