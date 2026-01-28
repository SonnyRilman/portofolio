interface BadgeProps {
    children: string;
    variant?: 'tech' | 'status';
    className?: string;
}

export default function Badge({ children, variant = 'tech', className = '' }: BadgeProps) {
    const variants = {
        tech: 'px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs sm:text-sm rounded-full font-semibold',
        status: 'px-3 py-1.5 bg-cyan-900/30 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm rounded-full font-mono'
    };

    return (
        <span className={`${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}
