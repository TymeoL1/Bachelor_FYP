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
    }

    return (
        <div className="overlay">
            <div className="overlay-content relative">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-2xl"
                >
                    ✖
                </button>

                <h2 className="text-xl font-semibold">Share your product</h2>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input"
                />
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="textarea"
                />
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="input"
                />
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="Bedding">Bedding</option>
                    <option value="Kitchenware">Kitchenware</option>
                    <option value="Decorations">Decorations</option>
                    <option value="Practical Tool">Practical Tool</option>
                    <option value="Clothing">Clothing</option>
                </select>

                <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className={`btn ${uploading ? "disabled" : ""}`}
                >
                    {uploading ? "Uploading..." : "Post Item"}
                </button>
            </div>
        </div>
    );
}

export default Post;
