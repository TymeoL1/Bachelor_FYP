import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Menu from "../components/Menu";
import Category from "../assets/confused.png";
import PictureDisplay from "../components/PictureDisplay";

function Home({ openPost }) {
    const navigate = useNavigate();
    const location = useLocation();
    const showPasswordAlert = location.state?.showPasswordAlert || false;
    const [searchKeyWord, setSearchKeyWord] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (
        <div className={`w-full min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                onPost={openPost}
            />

            {showPasswordAlert && (
                <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-yellow-300 text-black p-4 rounded-lg shadow-md">
                    <p>You haven't set a password yet!</p>
                    <button
                        onClick={() => navigate("/dashboard", { state: { openSetupProfile: true } })}
                        className="ml-4 bg-blue-500 text-white px-4 py-2 rounded-md"
                    >
                        Set a password now
                    </button>
                </div>
            )}
            
            <div
                className="relative px-10 h-[50vh] sm:h-[50vh] xl:h-[80vh] bg-cover bg-center"
                style={{ backgroundImage: `url('/bg04.jpg')` }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>

                <div className={`relative z-10 w-full flex flex-col items-center justify-center h-full transition-all duration-300 ${isSidebarOpen ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}>
                    <SearchBar searchKeyWord={searchKeyWord} setSearchKeyWord={setSearchKeyWord} />
                </div>
            </div>
            <Menu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            <div className="w-full flex items-center justify-center gap-6 mt-10">
                <img src={Category} alt="Category" className="w-16 h-16 md:w-20 md:h-20 object-contain" />
                <div className="text-center text-gray-800 font-bold text-2xl md:text-3xl">
                    Not sure where to start? <br /> Browse by category!
                </div>
            </div>
            <PictureDisplay />
        </div>
    );
}

export default Home;
