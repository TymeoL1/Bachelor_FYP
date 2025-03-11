import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import BackArrow from "../assets/back.png";
import ImageList from "../components/ImageList";
import Menu from "../components/Menu";
import ShelfCard from "../components/ShelfCard";

function MainPage({ openPost, toggleSidebar }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "items"));
                const itemsData = await Promise.all(querySnapshot.docs.map(async (docSnap) => {
                    const itemData = { id: docSnap.id, ...docSnap.data() };
                    
                    if (itemData.sellerId) {
                        const sellerRef = doc(db, "users", itemData.sellerId);
                        const sellerSnap = await getDoc(sellerRef);
                        if (sellerSnap.exists()) {
                            const sellerData = sellerSnap.data();
                            itemData.seller = {
                                avatar: sellerData.avatarUrl || "/default-avatar.png",
                                nickname: sellerData.nickname || "Unknown Seller",
                                nationality: sellerData.country || "Not specified"
                            };
                        } else {
                            itemData.seller = {
                                avatar: "/default-avatar.png",
                                nickname: "Unknown Seller",
                                nationality: "Not specified"
                                
                            };
                        }
                    } else {
                        itemData.seller = {
                            avatar: "/default-avatar.png",
                            nickname: "Unknown Seller",
                            nationality: "Not specified"
                        };
                    }

                    return itemData;
                }));

                const filteredItems = searchQuery 
                    ? itemsData.filter(item => 
                        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        item.description.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    : category 
                        ? itemsData.filter(item => item.category === category)
                        : itemsData;

                setItems(filteredItems);
            } catch (error) {
                console.error("Error fetching items: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, [searchQuery, category]);

    return (
        <div className={`px-10 min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} onPost={openPost} />
            <Menu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            <div className="w-full h-[30vh] sm:h-[20vh] mt-[15vh] flex border-b items-center relative px-10">
                <button
                    onClick={() => navigate("/home")}
                    className="absolute left-6 top-8 transition hover:scale-110"
                >
                    <img src={BackArrow} alt="Back" className="w-8 h-8" />
                </button>

                <h1 className="text-6xl ml-32 sm:ml-[8vh] flex-1">
                    {searchQuery
                        ? `Search Results for "${searchQuery}"`
                        : category
                        ? `Category: ${category}`
                        : "All Items"}
                </h1>
                <ImageList />
            </div>

            {loading ? (
                <p className="text-center text-lg mt-6">Loading items...</p>
            ) : (
                <div>
                    <ul>
                        {items.map(item => (
                            <li 
                                key={item.id} 
                                className="mb-6 cursor-pointer hover:bg-gray-100 p-3 rounded-md"
                                onClick={() => setSelectedItem(item)}
                            >
                                <h2 className="text-xl font-semibold">
                                    {item.isFree && <span style={{ color: "red" }}>🎁 </span>}
                                    {item.title}
                                </h2>
                                <p>{item.description}</p>
                                {item.imageUrl && (
                                    <img
                                        src={item.imageUrl}
                                        alt={item.title}
                                        className="w-48 h-48 object-cover"
                                    />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {selectedItem && <ShelfCard item={selectedItem} onClose={() => setSelectedItem(null)} />}
        </div>
    );
}

export default MainPage;
