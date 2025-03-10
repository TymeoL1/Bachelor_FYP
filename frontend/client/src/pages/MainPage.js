import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Menu from "../components/Menu";
import SearchBar from "../components/SearchBar";
import BackArrow from "../assets/back.png";
import ImageList from "../components/ImageList";

function MainPage({ openPost }) {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [searchParams] = useSearchParams();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const category = searchParams.get("category") || "";

    useEffect(() => {
        const fetchItems = async () => {
            const querySnapshot = await getDocs(collection(db, "items"));
            let itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            if (category) {
                itemsData = itemsData.filter(item => item.category === category);
            }

            setItems(itemsData);
        };
        fetchItems();
    }, [category]);


    return (
        <div className={`px-10 min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
            <Menu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            <div className="w-full h-[30vh] sm:h-[20vh] mt-[15vh] flex border-b items-center relative px-10">
                <button
                    onClick={() => navigate("/home")}
                    className="absolute left-6 top-8 transition hover:scale-110"
                >
                    <img src={BackArrow} alt="Back" className="w-8 h-8" />
                </button>

                <h1 className="text-6xl ml-32 sm:ml-[8vh] flex-1">
                    {category ? ` ${category}` : "All Items"}
                </h1>

                <ImageList category={category} />
            </div>

            <div>
                <ul>
                    {items.map(item => (
                        <li key={item.id} className="mb-6">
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
        </div>
    );
}

export default MainPage;
