import { useState, useEffect } from "react";
import { db } from "../firebase/firestore";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import ItemDetail from "./ItemDetail";
import SetupProfile from "./SetupProfile";
import { useNavigate } from "react-router-dom";

function DashBoard() {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showProfile, setShowProfile] = useState(false);

    const navigate = useNavigate();

    const fetchItems = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "items"));
            const itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setItems(itemsData);
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteDoc(doc(db, "items", id));
            fetchItems();
        } catch (error) {
            console.error("Error deleting item:", error);
        }
    };

    return (
        <div>
            <h1>Dashboard - Your Uploaded Items</h1>
            <button 
                onClick={() => navigate("/home")} 
                className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
                🏠 Back to Home
            </button>
            <button 
                onClick={() => setShowProfile(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
                修改个人信息
            </button>
            <ul>
                {items.map(item => (
                    <li key={item.id} style={{ marginBottom: "20px" }}>
                        <h2>
                            {item.isFree && <span style={{ color: "red" }}>❤️ </span>}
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
                        <p>📅 上传时间: {item.createdAt.toDate().toLocaleString()}</p>

                        <button onClick={() => setSelectedItem(item)} style={{ fontSize: "20px", cursor: "pointer" }}>
                            ✏️
                        </button>
                        
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            {showProfile && (
                <SetupProfile closeProfile={() => setShowProfile(false)} />
            )}
            
            {selectedItem && (
                <ItemDetail item={selectedItem} onClose={(refresh) => {
                    setSelectedItem(null);  
                    if (refresh) fetchItems();
                }} />
            )}
        </div>
    );
}

export default DashBoard;
