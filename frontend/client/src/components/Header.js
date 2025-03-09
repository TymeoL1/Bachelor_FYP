import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import menuIcon from "../assets/menu.png";

function Header({ toggleSidebar, onPost }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full h-20 z-50 transition-all duration-300 flex items-center px-6 ${scrolled ? "bg-[#f1f4ed] bg-opacity-90 backdrop-blur-md shadow-lg" : "bg-transparent"
                }`}
        >
            <button
                onClick={toggleSidebar}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 focus:outline-none"
            >
                <img src={menuIcon} alt="Menu"
                    className="w-full h-full invert object-contain opacity-90 hover:opacity-100 transition-transform duration-200 hover:scale-105" />
            </button>

            <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-white">
                MU Second Hand Market
            </h1>
            <button
                onClick={onPost}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-white transition"
            >
                Post Item
            </button>

        </header>
    );
}

export default Header;
