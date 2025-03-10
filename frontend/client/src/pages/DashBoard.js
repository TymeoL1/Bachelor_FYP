import { useState, useEffect } from "react";
import { db } from "../firebase/firestore";
import { collection, getDocs, deleteDoc, doc, getDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import ItemDetail from "./ItemDetail";
import SetupProfile from "./SetupProfile";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import countryFlags from "../assets/countryFlags";
import userBg from "../assets/user.jpg";
import Shelves from "../assets/warehouse.png";

function DashBoard() {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();
    const auth = getAuth();

    const fetchItems = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "items"));
            const itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setItems(itemsData);
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const fetchUserProfile = async () => {
        try {
            const currentUser = auth.currentUser;
            if (!currentUser) return;
            const userDoc = await getDoc(doc(db, "users", currentUser.uid));
            if (userDoc.exists()) {
                setUser(userDoc.data());
            }
        } catch (error) {
            console.error("Error fetching user profile:", error);
        }
    };

    useEffect(() => {
        fetchItems();
        fetchUserProfile();
    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteDoc(doc(db, "items", id));
            setItems((prevItems) => prevItems.filter(item => item.id !== id));
        } catch (error) {
            console.error("Error deleting item:", error);
        }
    };

    return (
        <div className="w-full min-h-screen bg-gray-100">
            <Header />

            {/* User Profile*/}
            <div
                className="relative w-full min-h-[40vh] flex justify-center items-center bg-cover bg-center"
                style={{ backgroundImage: `url(${userBg})` }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>

                <div className="relative flex flex-col items-center justify-center text-center px-10 bg-white bg-opacity-20 shadow-lg rounded-lg p-6 w-[350px]">
                    
                    <button
                        onClick={() => setShowProfile(true)}
                        className="absolute top-2 right-2 px-4 py-2 text-sm text-white transition"
                    >
                        Manage Info
                    </button>

                    {user && (
                        <div className="flex flex-col items-center mt-6">
                            {user.avatarUrl && (
                                <img
                                    src={user.avatarUrl}
                                    alt="User Avatar"
                                    className="w-24 h-24 rounded-full border border-gray-300 shadow-md mb-3"
                                />
                            )}
                            <p className="text-lg font-semibold text-white">{user.nickname || "User"}</p>
                            <div className="flex items-center mt-2">
                                {user.country && countryFlags[user.country] && (
                                    <img
                                        src={countryFlags[user.country]}
                                        alt={user.country}
                                        className="w-6 h-4 mr-2"
                                    />
                                )}
                                <span className="text-gray-200">{user.country}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* My Shelves */}
            <div className="container flex mx-auto p-6">
                <img src={Shelves} alt="Shelves" className="w-16 h-16 md:w-20 md:h-20 object-contain" />
                <h1 className="text-3xl font-bold mb-4 ml-4 mt-5">My Shelves</h1>
            </div>

            <div className="grid grid-cols-3 gap-4 container mx-auto">
                {items.map(item => (
                    <ProductCard
                        key={item.id}
                        item={item}
                        onEdit={setSelectedItem}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            {showProfile && (
                <SetupProfile
                    closeProfile={() => {
                        setShowProfile(false);
                        fetchUserProfile();
                    }}
                    user={user}
                />
            )}

            {selectedItem && (
                <ItemDetail
                    item={selectedItem}
                    onClose={(refresh) => {
                        setSelectedItem(null);
                        if (refresh) fetchItems();
                    }}
                />
            )}
        </div>
    );
}

export default DashBoard;
