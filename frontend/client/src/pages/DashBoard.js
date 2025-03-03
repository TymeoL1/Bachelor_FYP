import { useState, useEffect } from "react";
import { db } from "../firebase/firestore";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import ItemDetail from "./ItemDetail";
import { useNavigate } from "react-router-dom";

function DashBoard() {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const navigate = useNavigate();

    const fetchItems = async () => {
        const querySnapshot = await getDocs(collection(db, "items"));
        const itemsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setItems(itemsData);
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id) => {
        await deleteDoc(doc(db, "items", id));
        // 更改后刷新界面
        fetchItems();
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

                        {/* 编辑按钮（铅笔图标） */}
                        <button onClick={() => setSelectedItem(item)} style={{ fontSize: "20px", cursor: "pointer" }}>
                            ✏️
                        </button>
                        
                        {/* 删除按钮 */}
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            {/* 弹出详情页面 */}
            {selectedItem && <ItemDetail item={selectedItem} onClose={(refresh) => {
                setSelectedItem(null);  
                if (refresh) fetchItems();  // ✅ 关闭后刷新数据
            }} />}
        </div>
    );
}

export default DashBoard;
