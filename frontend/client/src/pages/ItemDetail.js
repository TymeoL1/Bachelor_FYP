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

            <div className="flex justify-center items-center min-h-[40vh]">
                <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center text-center w-80">
                    <h2 className="text-2xl font-bold mb-4">User Profile</h2>
                    
                    {user && (
                        <div className="flex flex-col items-center">
                            {user.avatarUrl && (
                                <img 
                                    src={user.avatarUrl} 
                                    alt="User Avatar" 
                                    className="w-24 h-24 rounded-full border border-gray-300 shadow-md mb-3"
                                />
                            )}
                            <p className="text-lg font-semibold">{user.nickname || "User"}</p>
                            <div className="flex items-center mt-2">
                                {user.country && countryFlags[user.country] && (
                                    <img 
                                        src={countryFlags[user.country]} 
                                        alt={user.country} 
                                        className="w-6 h-4 mr-2"
                                    />
                                )}
                                <span className="text-gray-600">{user.country}</span>
                            </div>
                        </div>
                    )}

                    <button 
                        onClick={() => setShowProfile(true)}
                        className="w-full mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition"
                    >
                        Manage Personal Info
                    </button>

                    <button 
                        onClick={() => navigate("/home")} 
                        className="w-full mt-2 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700 transition"
                    >
                        🏠 Back to Home
                    </button>
                </div>
            </div>

            <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-4 text-center">Your Uploaded Items</h1>
                
                <div className="grid grid-cols-3 gap-4">
                    {items.map(item => (
                        <ProductCard 
                            key={item.id} 
                            item={item} 
                            onEdit={setSelectedItem} 
                            onDelete={handleDelete} 
                        />
                    ))}
                </div>
            </div>

            {showProfile && (
                <SetupProfile closeProfile={() => setShowProfile(false)} />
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
