import SectionHeader from '../ui/SectionHeader';

import { skills } from '../../data/skills';

export default function SkillsSection() {
    return (
        <section id="skills" className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] -z-10 animate-pulse animation-delay-500"></div>

            <div className="container mx-auto max-w-7xl">
                <SectionHeader
                    title="Tech Arsenal"
                    subtitle="My weapons of choice for building digital experiences"
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="group relative bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden"
                        >
                            {/* Hover Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                            <div className="relative z-10 flex flex-col items-center text-center">
                                {/* Icon Container with Glow */}
                                <div className="w-16 h-16 sm:w-20 sm:h-20 mb-6 relative flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                                    <div className="text-5xl sm:text-6xl drop-shadow-lg">
                                        {skill.icon}
                                    </div>
                                </div>

                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                                    {skill.name}
                                </h3>

                                {/* Decorative Line */}
                                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${skill.color} opacity-50 group-hover:w-full transition-all duration-500 mt-2`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
