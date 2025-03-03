import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate } from "react-router-dom";

function Home({ openPost }) {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [searchKeyWord, setSearchKeyWord] = useState("");
    const [filterFree, setFilterFree] = useState(false);
    const [sortNewest, setSortNewest] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        const fetchItems = async () => {
            const querySnapshot = await getDocs(collection(db, "items"));
            let itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            
            // 关键词
            if (searchKeyWord) {
                itemsData = itemsData.filter(item => 
                    item.title.toLowerCase().includes(searchKeyWord.toLowerCase()) || 
                    item.description.toLowerCase().includes(searchKeyWord.toLowerCase())
                );
            }

            // 过滤
            if (filterFree) {
                itemsData = itemsData.filter(item => item.isFree);
            }

            // 类别
            if (selectedCategory) {
                itemsData = itemsData.filter(item => item.category === selectedCategory);
            }

            // 排序
            itemsData.sort((a, b) => sortNewest ? 
                b.createdAt.toMillis() - a.createdAt.toMillis() : 
                a.createdAt.toMillis() - b.createdAt.toMillis()
            );

            setItems(itemsData);
        };
        fetchItems();
    }, [searchKeyWord, filterFree, sortNewest, selectedCategory]);

    return (
        <div>
            <h1>Home Page</h1>

            <input
                type="text"
                placeholder="Search..."
                value={searchKeyWord}
                onChange={(e) => setSearchKeyWord(e.target.value)}
                className="w-full px-2 py-2 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="mb-4">
                <label>
                    <input 
                        type="checkbox" 
                        checked={filterFree} 
                        onChange={(e) => setFilterFree(e.target.checked)}
                    /> Only Free
                </label>

                <button 
                    onClick={() => setSortNewest(!sortNewest)}
                    className="ml-4 px-3 py-1 border rounded-md bg-gray-200 hover:bg-gray-300 transition"
                >
                    {sortNewest ? "The Newest ↓" : "The Oldest ↑"}
                </button>

                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="Kitchenware">Kitchenware</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Clothing">Clothing</option>
                </select>
            </div>

            <button onClick={openPost}>Post Your Item Now!</button>
            <button onClick={() => navigate("/dashboard")}>DashBoard</button>

            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        <h2>
                            {item.isFree && <span style={{ color: "red" }}>🎁 </span>}
                            {item.title}
                        </h2>
                        <p>{item.description}</p>
                        {item.imageUrl && (
                            <img 
                                src={item.imageUrl} 
                                alt={item.title} 
                                style={{ width: "150px", height: "150px", objectFit: "cover" }} 
                            />
                        )}
                        <p>📅 Upload Time: {item.createdAt.toDate().toLocaleString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Home;
