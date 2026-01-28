import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
    return (
        <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl ${hover ? 'hover:bg-white/10 transition' : ''} ${className}`}>
            {children}
        </div>
    );
}
