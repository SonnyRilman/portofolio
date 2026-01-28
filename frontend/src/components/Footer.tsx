export default function Footer() {
    return (
        <footer className="bg-gray-800 p-6 text-white text-center mt-auto">
            <div className="flex justify-center space-x-4 mb-4">
                <a href="https://www.linkedin.com/in/albertus-sony-setiawan-rilman-35a44235a/" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300">LinkedIn</a>
                <a href="mailto:rilmansonny@gmail.com" className="text-blue-400 hover:text-blue-300">Email</a>
                <span className="text-gray-400">|</span>
                <span className="text-gray-400">+62 81236565860</span>
            </div>
            <p>&copy; {new Date().getFullYear()} Albertus Sony Setiawan Rilman. All rights reserved.</p>
        </footer>
    );
}
