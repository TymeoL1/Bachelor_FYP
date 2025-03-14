import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import BackArrow from "../assets/back.png";
import ImageList from "../components/ImageList";
import Menu from "../components/Menu";
import ShelfCard from "../components/ShelfCard";
import Tag from "../assets/tag.png";

function MainPage({ openPost, toggleSidebar }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showFreeOnly, setShowFreeOnly] = useState(false);
    const [sortByDate, setSortByDate] = useState(0);

    useEffect(() => {
        setLoading(true);
    
        (async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "items"));
                let itemsData = querySnapshot.docs.map(docSnap => {
                    const itemData = { id: docSnap.id, ...docSnap.data() };
    
                    itemData.createdAt = itemData.createdAt?.toDate
                        ? itemData.createdAt.toDate()
                        : new Date(itemData.createdAt || 0);
    
                    return itemData;
                });
    
                let filteredItems = searchQuery
                    ? itemsData.filter(item =>
                        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.description.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    : category
                        ? itemsData.filter(item => item.category === category)
                        : itemsData;
    
                if (showFreeOnly) {
                    filteredItems = filteredItems.filter(item => item.isFree);
                }

                if (sortByDate === 1) {
                    console.log("Filter items by latest");
                    filteredItems = [...filteredItems].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                } 
                else 
                {
                    console.log("Sort by default");
                }
    
                setItems(filteredItems);
            } catch (error) {

                console.error("Error fetching items:", error);

            } finally {

                setLoading(false);
            }
        })();

    }, [searchQuery, category, showFreeOnly, sortByDate]); 


    const toggleFreeItems = () => {
        setShowFreeOnly(!showFreeOnly);
        console.log("Free Items Only");
    };

    const toggleSortByDate = () => {
        setSortByDate(prev => (prev === 0 ? 1 : 0));
        console.log(`Sorting by Date: ${sortByDate === 0 ? "newest" : "default"}`);
    };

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
                            ? `${category}`
                            : "All Items"}
                </h1>
                <ImageList />
            </div>

            <div>
                <div
                    className="ml-6 flex items-center space-x-3 cursor-pointer select-none mt-5"
                    onClick={toggleFreeItems}
                >
                    <div className={`w-6 h-6 flex items-center justify-center border-2 rounded-md transition-all ${showFreeOnly ? "border-blue-500 text-blue-500" : "border-gray-400 text-white"
                        }`}>
                        {showFreeOnly && "✔"}
                    </div>

                    <span className="text-lg text-gray-700">Free Items Only 🎁</span>
                </div>

                <div
                    className="ml-6 flex items-center space-x-3 cursor-pointer select-none"
                    onClick={toggleSortByDate}
                >
                    <div className={`w-6 h-6 flex items-center justify-center border-2 rounded-md transition-all ${sortByDate ? "border-green-500 text-green-500" : "border-gray-400 text-white"
                        }`}>
                        {sortByDate && "✔"}
                    </div>
                    <span className="text-lg text-gray-700"> 
                        {sortByDate === 1 ? "Sort by Date (newest)" : "Sort by Date (Defult)"}
                        </span>
                </div>
            </div>


            {loading ? (
                <p className="text-center text-lg mt-6">Loading items...</p>
            ) : items.length === 0 ? (
                <p className="text-center text-lg text-gray-500 mt-6">No Results Found</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
                    {items
                        .filter(item => !showFreeOnly || item.isFree)
                        .sort((a, b) =>
                            sortByDate ? new Date(b.createdAt) - new Date(a.createdAt) : 0
                        )
                        .map(item => (
                            <div
                                key={item.id}
                                className="min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[500px] cursor-pointer p-4 rounded-lg shadow-lg border transition-transform transform hover:scale-105 space-y-4"
                                onClick={() => setSelectedItem(item)}
                            >
                                {item.imageUrl && (
                                    <img
                                        src={item.imageUrl}
                                        alt={item.title}
                                        className="w-full h-2/3 rounded-md mb-4"
                                    />
                                )}
                                <h2 className="text-3xl font-bold flex items-center gap-4 border-b pb-2">
                                    <img src={Tag} alt="Tag" className="w-8 h-8 inline-block" />
                                    {item.isFree && <span className="text-red-500">🎁 </span>}
                                    {item.title}
                                </h2>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                </div>
            )}

            {selectedItem && <ShelfCard item={selectedItem} onClose={() => setSelectedItem(null)} />}
        </div>
    );
}

export default MainPage;
