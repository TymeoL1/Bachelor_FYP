import { useState } from "react";
import { db } from "../firebase/firestore";
import { doc, updateDoc } from "firebase/firestore";
import FadeInText from '../components/FadeInText';
import WaveDivider from '../components/WaveDivider';

function ItemDetail({ item, onClose }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(item.title);
    const [description, setDescription] = useState(item.description);
    const [category, setCategory] = useState(item.category || "");
    const [isFree, setIsFree] = useState(item.isFree);

    const handleSave = async () => {
        const itemRef = doc(db, "items", item.id);
        await updateDoc(itemRef, {
            title,
            description,
            category: category || "",
            isFree
        });

        alert("Your listing is now fresh & updated! ✨");
        setIsEditing(false);
        onClose(true);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">

                <h2 className="text-2xl font-bold mb-4 text-center">Item Detial</h2>

                <div className="space-y-3">
                    <div>
                        <label className="block font-medium">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            disabled={!isEditing}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div>
                        <label className="block font-medium">Describe</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            disabled={!isEditing}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div>
                        <label className="block font-medium">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            disabled={!isEditing}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Choose Categories</option>
                            <option value="Kitchenware">Kitchenware</option>
                            <option value="Furniture">Furniture</option>
                            <option value="Clothing">Clothing</option>
                            <option value="add more">add more..</option>
                        </select>
                    </div>

                    <div className="flex items-center space-x-2">
                        <label>
                            <input
                                type="checkbox"
                                checked={isFree}
                                onChange={(e) => setIsFree(e.target.checked)}
                                disabled={!isEditing}
                                className="h-5 w-5"
                            />
                            100% Free – No Strings Attached
                        </label>
                    </div>

                    {item.imageUrl && (
                        <div className="flex justify-center">
                            <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-48 h-48 object-cover rounded-md"
                            />
                        </div>
                    )}
                </div>

                <div className="mt-5 flex justify-between"></div>
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
                    {isEditing ? "Cancel" : "Change"}
                </button>

                {isEditing &&
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">Save Your Change</button>}
                <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
                >
                    Close</button>
            </div>
        </div>
    );
}

export default ItemDetail;
