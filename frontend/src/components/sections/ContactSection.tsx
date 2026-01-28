import { useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';

export default function ContactSection() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate form submission
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="relative py-20 sm:py-28 md:py-32 px-4 sm:px-6 lg:px-8 bg-black/30 backdrop-blur-sm">
            <div className="container mx-auto max-w-4xl relative z-10">
                <SectionHeader title="Get In Touch" />

                <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4 text-center">
                    Have a project in mind? Let's collaborate!
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-gray-300 font-medium mb-10 sm:mb-12 px-4">
                    <a href="mailto:rilmansonny@gmail.com" className="hover:text-blue-400 transition flex items-center justify-center gap-2 text-sm sm:text-base">
                        <span className="text-xl sm:text-2xl">✉</span> rilmansonny@gmail.com
                    </a>
                    <a href="tel:+6281236565860" className="hover:text-blue-400 transition flex items-center justify-center gap-2 text-sm sm:text-base">
                        <span className="text-xl sm:text-2xl">📞</span> +62 812 3656 5860
                    </a>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
                    <Input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />

                    <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />

                    <Textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={6}
                    />

                    <Button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full"
                    >
                        {status === 'submitting' ? 'Sending...' : 'Send Message →'}
                    </Button>

                    {status === 'success' && (
                        <p className="text-center text-green-400 font-medium text-sm sm:text-base">
                            ✓ Message sent successfully!
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
