import SectionHeader from '../ui/SectionHeader';
import { certifications } from '../../data/certifications';

export default function CertificationsSection() {
    return (
        <section id="certifications" className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-900/40 backdrop-blur-sm -mt-20 pt-32 clip-path-slant-reverse">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto max-w-7xl relative z-10">
                <SectionHeader
                    title="Certifications"
                    subtitle="Continuous learning and professional development"
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {certifications.map((cert) => (
                        <div
                            key={cert.id}
                            className="group relative bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1"
                        >
                            {/* Certificate Image/Preview Area */}
                            <div className="relative h-48 bg-gradient-to-br from-gray-700 to-gray-800 overflow-hidden">
                                {cert.image ? (
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                        onError={(e) => {
                                            // Fallback if image fails
                                            e.currentTarget.style.display = 'none';
                                            e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                                            const span = document.createElement('span');
                                            span.innerText = cert.icon || '🎓';
                                            span.className = 'text-6xl animate-bounce';
                                            e.currentTarget.parentElement?.appendChild(span);
                                        }}
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <span className="text-6xl">{cert.icon}</span>
                                    </div>
                                )}

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>

                                {/* Date Badge */}
                                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs font-medium text-gray-300">
                                    {cert.date}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                    {cert.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    Issued by <span className="text-gray-300 font-medium">{cert.issuer}</span>
                                </p>
                            </div>

                            {/* Decorative Bottom Bar */}
                            <div className="h-1 w-full bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
