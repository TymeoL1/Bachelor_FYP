import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firestore";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Menu from "../components/Menu";
import Category from "../assets/confused.png";
import PictureDisplay from "../components/PictureDisplay";
import SetupProfile from "./SetupProfile";

function Home({ openPost }) {
    const navigate = useNavigate();
    const auth = getAuth();
    const [showSetupProfile, setShowSetupProfile] = useState(false);
    const [hasCheckedPassword, setHasCheckedPassword] = useState(false);
    const [user, setUser] = useState(null);
    const [searchKeyWord, setSearchKeyWord] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser && !hasCheckedPassword) {
                console.log("User is logged in:", currentUser.uid);
                await checkUserData(currentUser.uid);
                setHasCheckedPassword(true);
            }
        });
        return () => unsubscribe();
    }, [auth, hasCheckedPassword]);

    const checkUserData = async (uid) => {
        try {
            const userRef = doc(db, `users/${uid}`);
            const passwordRef = doc(db, `user_id/${uid}`);

            const userDoc = await getDoc(userRef);
            const passwordDoc = await getDoc(passwordRef);

            let userData = {};
            let passwordData = {};

            if (userDoc.exists()) {
                userData = userDoc.data();
            }

            if (passwordDoc.exists()) {
                passwordData = passwordDoc.data();
            }

            const mergedUserData = { ...userData, ...passwordData };
            setUser(mergedUserData);

            if (!passwordData.password || passwordData.password.trim() === "") {
                console.log("No password found, opening SetupProfile");
                setShowSetupProfile(true);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };


    return (
        <div className={`w-full min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                onPost={openPost}
            />

            {showSetupProfile && user && (
                <SetupProfile
                    user={user}
                    closeProfile={() => {
                        setShowSetupProfile(false);
                        navigate("/home", { replace: true });
                    }}
                />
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
