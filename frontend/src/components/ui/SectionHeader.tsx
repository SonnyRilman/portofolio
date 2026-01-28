interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function SectionHeader({ title, subtitle, className = '' }: SectionHeaderProps) {
    return (
        <div className={`text-center mb-12 md:mb-16 ${className}`}>
            <h2 className="text-4xl sm:text-5xl font-black mb-3 md:mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                    {title}
                </span>
            </h2>
            {subtitle && (
                <p className="text-gray-400 text-base sm:text-lg">{subtitle}</p>
            )}
        </div>
    );
}
