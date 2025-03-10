import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Menu from "../components/Menu";
import Category from "../assets/confused.png";
import PictureDisplay from "../components/PictureDisplay";

function Home({ openPost }) {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [searchKeyWord, setSearchKeyWord] = useState("");
    const [filterFree, setFilterFree] = useState(false);
    const [sortNewest, setSortNewest] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const fetchItems = async () => {
            const querySnapshot = await getDocs(collection(db, "items"));
            let itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            if (searchKeyWord) {
                itemsData = itemsData.filter(item =>
                    item.title.toLowerCase().includes(searchKeyWord.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchKeyWord.toLowerCase())
                );
            }

            if (filterFree) {
                itemsData = itemsData.filter(item => item.isFree);
            }

            if (selectedCategory) {
                itemsData = itemsData.filter(item => item.category === selectedCategory);
            }

            itemsData.sort((a, b) => sortNewest ?
                b.createdAt.toMillis() - a.createdAt.toMillis() :
                a.createdAt.toMillis() - b.createdAt.toMillis()
            );

            setItems(itemsData);
        };
        fetchItems();
    }, [searchKeyWord, filterFree, sortNewest, selectedCategory]);

    return (
        <div className={`w-full min-h-screen ${isSidebarOpen ? "overflow-hidden" : ""}`}>
            <Header
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                onPost={openPost}
            />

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
