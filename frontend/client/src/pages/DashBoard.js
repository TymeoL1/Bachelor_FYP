import { useState, useEffect, useCallback } from "react";
import { db } from "../firebase/firestore";
import { collection, getDocs, deleteDoc, doc, getDoc, query, where } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { useLocation } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import SetupProfile from "./SetupProfile";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import Menu from "../components/Menu";
import countryFlags from "../assets/countryFlags";
import userBg from "../assets/user.jpg";
import Shelves from "../assets/warehouse.png";

function DashBoard({ openPost, toggleSidebar }) {
    const location = useLocation();
    const openSetupProfile = location.state?.openSetupProfile || false;

    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showProfile, setShowProfile] = useState(openSetupProfile);
    const [user, setUser] = useState(null);
    const [showDetail, setShowDetail] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const auth = getAuth();

    const fetchItems = async () => {
        const currentUser = auth.currentUser;
        if (!currentUser) {
            console.log("User not logged in, skipping item fetch.");
            return;
        }
    
        try {
            const querySnapshot = await getDocs(
                query(collection(db, "items"), where("sellerId", "==", currentUser.uid))
            );
    
            setItems(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const fetchUserProfile = useCallback(async () => {
        const currentUser = auth.currentUser;
        if (!currentUser) return;

        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) setUser(userDoc.data());
    }, [auth]);

    useEffect(() => {
        fetchItems();
        fetchUserProfile();
        if (openSetupProfile) {
            setShowProfile(true);
        }
    }, [fetchUserProfile, openSetupProfile]);

    const handleDelete = async (id) => {
        try {
            console.log(`Attempting to delete item with ID: ${id}`);
    
            await deleteDoc(doc(db, "items", id));
    
            console.log(`Item with ID: ${id} deleted successfully from Firestore!`);
    
            setItems(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error(`Error deleting item with ID: ${id}`, error);
        }
    };

    return (
        <div className={`w-full min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} onPost={openPost} />
            <Menu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            <div className="relative w-full min-h-[40vh] flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: `url(${userBg})` }}>
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="relative flex flex-col items-center bg-white bg-opacity-20 rounded-lg p-6 w-[350px]">
                    <button onClick={() => setShowProfile(true)} className="absolute top-2 right-2 text-white">Manage</button>
                    {user && (
                        <div className="flex flex-col items-center mt-6 text-white">
                            {user.avatarUrl && <img src={user.avatarUrl} alt="Avatar" className="w-24 h-24 rounded-full mb-3" />}
                            <p className="font-semibold">{user.nickname || "User"}</p>
                            <div className="flex items-center mt-2">
                                {user.country && countryFlags[user.country] && (
                                    <img src={countryFlags[user.country]} alt={user.country} className="w-6 h-4 mr-2" />
                                )}
                                <span>{user.country}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="container flex mx-auto p-6">
                <img src={Shelves} alt="" className="w-16 h-16 object-contain" />
                <h1 className="text-3xl font-bold mb-4 ml-4 mt-5">My Shelves</h1>
            </div>

            <div className="grid grid-cols-3 gap-4 container mx-auto">
                {items.map(item => (
                    <ProductCard
                        key={item.id}
                        item={item}
                        onEdit={() => { setSelectedItem(item); setShowDetail(true); }}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            {showProfile && <SetupProfile closeProfile={() => { setShowProfile(false); fetchUserProfile(); }} user={user} />}
            {showDetail && selectedItem && (
                <ItemDetail
                    item={selectedItem}
                    onClose={(refresh) => {
                        setShowDetail(false);
                        setSelectedItem(null);
                        if (refresh) fetchItems();
                    }}
                />
            )}
        </div>
    );
}

export default DashBoard;
