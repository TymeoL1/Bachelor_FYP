import { useState } from "react";
import { db } from "../firebase/firestore";
import { uploadImage } from "../firebase/storage";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";

function Post({ onClose }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [isFree, setIsFree] = useState(false);
    const [category, setCategory] = useState("");
    const [uploading, setUploading] = useState(false);

    const handleUpload = async () => {
        if (!image || !description || !title || !category) {
            alert("Need More info");
            return;
        }

        setUploading(true);
        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if (!user) {
                alert("You must log in first!");
                setUploading(false);
                return;
            }

            const imageUrl = await uploadImage(image);

            await addDoc(collection(db, "items"), {
                title,
                description,
                category,
                imageUrl,
                isFree,
                sellerId: user.uid,
                createdAt: Timestamp.now(),
            });
            
            alert("Success!");
            setTitle("");
            setDescription("");
            setCategory("");
            setImage(null);
        } catch (error) {
            console.error("Upload Failed", error);
            alert("Upload Failed, try again please!");
        }
        setUploading(false);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full relative">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Share your product</h2>
                    <button
                        onClick={onClose}
                        className="text-2xl text-gray-600 hover:text-gray-900"
                    >
                        ✖
                    </button>
                </div>
                
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full h-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                        className="w-full px-3 py-2 border rounded-md"
                    />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md bg-white"
                    >
                        <option value="">Select Category</option>
                        <option value="Bedding">Bedding</option>
                        <option value="Kitchenware">Kitchenware</option>
                        <option value="Decorations">Decorations</option>
                        <option value="Practical Tool">Practical Tool</option>
                        <option value="Clothing">Clothing</option>
                    </select>
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={isFree}
                            onChange={(e) => setIsFree(e.target.checked)}
                            className="h-5 w-5"
                        />
                        <span className="text-gray-700">Free Item</span>
                    </div>
                </div>
                
                <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className={`w-full mt-4 py-2 text-white rounded-md transition ${uploading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700"}`}
                >
                    {uploading ? "Uploading..." : "Post Item"}
                </button>
            </div>
        </div>
    );
}

export default Post;
