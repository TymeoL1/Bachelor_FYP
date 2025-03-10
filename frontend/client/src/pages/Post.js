import { useState } from "react";
import { db } from "../firebase/firestore";
import { uploadImage } from "../firebase/storage";
import { collection, addDoc, Timestamp } from "firebase/firestore";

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
            const imageUrl = await uploadImage(image);

            await addDoc(collection(db, "items"), {
                title,
                description,
                imageUrl,
                isFree,
                category,
                createdAt: Timestamp.now()
            });

            alert("Success！");
            setTitle("");
            setDescription("");
            setImage(null);
            setIsFree(false);
            setCategory("");

        } catch (error) {
            console.error("Upload Failed", error);
            alert("Upload Failed, try again plz!");
        }
        setUploading(false);
    };

    return (
        <div className="overlay">
            <div className="overlay-content relative">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 px-3 py-1 bg-white text-gray-700 rounded-full hover:bg-gray-200 focus:outline-none border-0 shadow-none"
                >
                    ❌
                </button>

                <h1 className="text-2xl font-semibold mb-4">Share your product</h1>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-1 py-2 border-b rounded-md mb-4"
                />

                <textarea
                    placeholder="Tell Us About Your Item"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full h-20 px-1 py-2 border rounded-md mb-4"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="w-full mb-4"
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 mb-4 rounded-md px-2 py-2 border border-gray-300 text-left w-full">
                    <option value="">Choose Categories</option>
                    <option value="Bedding">Bedding</option>
                    <option value="Kitchenware">Kitchenware</option>
                    <option value="Decorations">Decorations</option>
                    <option value="Practical Tool">Practical Tool</option>
                    <option value="Clothing">Clothing</option>
                    
                </select>

                <label className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        checked={isFree}
                        onChange={(e) => setIsFree(e.target.checked)}
                        className="h-5 w-5"
                    />
                    <span className="text-gray-700">100% Free – No Strings Attached</span>
                </label>

                <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className={`mt-4 px-4 py-2 text-white rounded-md transition ${uploading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700"
                        }`}
                >
                    {uploading ? "Uploading..." : "Upload"}
                </button>
            </div>
        </div>
    );
}

export default Post;
