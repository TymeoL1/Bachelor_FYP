import { useState } from "react";
import { db } from "../firebase/firestore";
import { doc, updateDoc } from "firebase/firestore";

function ItemDetail({ item, onClose }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(item.title);
    const [description, setDescription] = useState(item.description);
    const [category, setCategory] = useState(item.category || "");
    const [isFree, setIsFree] = useState(item.isFree);

    const handleSave = async () => {
        try {

            console.log("Updating item in Firestore:", { 
                id: item.id, 
                newTitle: title, 
                newDescription: description, 
                newCategory: category, 
                isFree: isFree 
            });

            await updateDoc(doc(db, "items", item.id), {
                title,
                description,
                category: category || "",
                isFree
            });
            
            console.log("Item updated successfully in Firestore!");

            alert("Your listing is updated!");
            setIsEditing(false);
            onClose(true);

        } catch (error) {
            console.error("Error updating item:", error);
            alert("Failed to update item.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full relative">
                <h2 className="text-2xl font-bold mb-4 text-center">Item Detail</h2>

                <button onClick={() => onClose(false)} className="absolute top-2 right-2 text-gray-600 hover:text-gray-900">
                    ❌
                </button>

                <div className="space-y-3">
                    <label>Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} disabled={!isEditing} className="w-full px-3 py-2 border rounded-md" />

                    <label>Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} disabled={!isEditing} className="w-full px-3 py-2 border rounded-md" />

                    <label>Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} disabled={!isEditing} className="w-full px-3 py-2 border rounded-md">
                        <option value="">Choose Category</option>
                        <option value="Bedding">Bedding</option>
                        <option value="Kitchenware">Kitchenware</option>
                        <option value="Decoration">Decoration</option>
                        <option value="Practical Tool">Practical Tool</option>
                        <option value="Clothing">Clothing</option>
                    </select>

                    <label className="flex items-center space-x-2">
                        <input 
                            type="checkbox" 
                            checked={isFree} 
                            onChange={(e) => setIsFree(e.target.checked)} 
                            disabled={!isEditing}
                        />
                        <span>Is this item free?</span>
                    </label>
                </div>

                <div className="mt-5 flex justify-between">
                    <button onClick={() => setIsEditing(!isEditing)} className="px-4 py-2 bg-yellow-500 text-white rounded-md">
                        {isEditing ? "Cancel" : "Edit"}
                    </button>
                    {isEditing && <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded-md">Save</button>}
                </div>
            </div>
        </div>
    );
}

export default ItemDetail;
