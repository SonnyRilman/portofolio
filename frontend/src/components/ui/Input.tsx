interface InputProps {
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    className?: string;
}

export default function Input({
    type = 'text',
    placeholder,
    value,
    onChange,
    required = false,
    className = ''
}: InputProps) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={`w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 px-4 sm:px-6 py-3 sm:py-4 rounded-xl focus:outline-none focus:border-blue-500 transition text-sm sm:text-base ${className}`}
        />
    );
}
