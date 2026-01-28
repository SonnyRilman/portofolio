interface TextareaProps {
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    required?: boolean;
    rows?: number;
    className?: string;
}

export default function Textarea({
    placeholder,
    value,
    onChange,
    required = false,
    rows = 5,
    className = ''
}: TextareaProps) {
    return (
        <textarea
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            rows={rows}
            className={`w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 px-4 sm:px-6 py-3 sm:py-4 rounded-xl focus:outline-none focus:border-blue-500 transition resize-none text-sm sm:text-base ${className}`}
        />
    );
}
