import React from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import closeIcon from "../assets/cross.png";

function Menu({ isSidebarOpen, setIsSidebarOpen }) {
    const navigate = useNavigate();
    const auth = getAuth();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            navigate("/");
        } catch (error) {
            console.error("Sign out failed:", error);
        }
    };

    return (
        <>
            <div className={`fixed inset-0 z-50 top-0 left-0 h-full w-full flex transition-opacity duration-500 
                ${isSidebarOpen ? "opacity-200 pointer-events-auto ease-in-out" : "opacity-0 pointer-events-none"}`}
            >
                <div className="w-1/2 bg-[#f1f4ed] h-full p-6 relative">

                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="absolute top-[60px] left-[50px] w-9 h-9"
                    >
                        <img src={closeIcon} alt="Close" className="w-full h-full object-contain" />
                    </button>

                    <div className="absolute top-[60px] left-[120px]">
                        <h2 className="text-3xl font-bold">Menu</h2>
                    </div>

                    <div className="absolute w-[50%] h-[50%] top-1/3 left-[200px]">
                        <ul className="space-y-4 text-4xl space-y-6 text-center font-thin">
                            <li 
                                className="p-5 border-b cursor-pointer hover:text-[#5c8063] transition duration-300"
                                onClick={() => {
                                    navigate("/dashboard");
                                    setIsSidebarOpen(false);
                                }}
                            >
                                My Dashboard
                            </li>
                            <li 
                                className="p-5 border-b cursor-pointer hover:text-[#5c8063] transition duration-300"
                                onClick={() => {
                                    navigate("/chat");
                                    setIsSidebarOpen(false);
                                }}
                            >
                                💬 Chat
                            </li>
                            <li className="p-5 border-b cursor-pointer hover:text-[#5c8063] transition duration-300">Options 3</li>
                            <li 
                                className="p-5 border-b cursor-pointer text-red-500 hover:text-red-700 transition duration-300"
                                onClick={handleSignOut}
                            >
                                🚪 Sign Out
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="w-1/2 flex relative">
                    <img src="/bg01.jpg" alt="" className="absolute inset-0 w-full h-full object-cover filter sepia brightness-90" />
                </div>
            </div>
        </>
    );
}

export default Menu;
