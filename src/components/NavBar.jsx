import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav className="sticky top-0 z-50 backdrop-blur bg-black/60 border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
                to="/" className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent"
                >
                My Movie Project Explorer
            </Link>

            <span className="text-sm text-gray-400 hidden sm:block">
                Discover Movies. Dive Deep.
            </span>
            </div>
        </nav>
        
    );
}

export default NavBar;