import React, { useState } from "react";

function ProductCard({ item, onEdit, onDelete }) {
    const [showFullDescription, setShowFullDescription] = useState(false);
    const maxLines = 2;

    const handleDelete = () => {
        const confirmDelete = window.confirm(`Are you sure you want to delete "${item.title}"?`);
        if (confirmDelete) {
            onDelete(item.id);
        }
    };

    return (
        <div className="border rounded-lg shadow-md p-4 w-full min-h-[24rem] bg-white flex flex-col justify-between">
            <h2 className="text-xl font-semibold truncate flex justify-between">
                <span>
                    {item.isFree && <span className="text-red-500">🎁 </span>}
                    {item.title}
                </span>
                <span className="text-sm text-gray-500">
                    👤 {item.sellerNickname || "Unknown"}
                </span>
            </h2>
            
            <div className="relative text-gray-600">
                <p
                    className={`overflow-hidden ${showFullDescription ? "" : "line-clamp-2"} pr-10`} 
                    style={{
                        display: "-webkit-box",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: showFullDescription ? "unset" : maxLines,
                        overflow: "hidden",
                        position: "relative",
                    }}
                >
                    {item.description}
                </p>

                {!showFullDescription && item.description.length > 50 && (
                    <span 
                        onClick={() => setShowFullDescription(true)}
                        className="absolute bottom-0 right-0 bg-white text-blue-500 cursor-pointer hover:underline text-sm pl-1"
                        style={{ paddingLeft: "5px" }}
                    >
                        More
                    </span>
                )}
            </div>

            {showFullDescription && (
                <button
                    onClick={() => setShowFullDescription(false)}
                    className="text-blue-500 hover:underline text-sm mt-2"
                >
                    Hide
                </button>
            )}

            {item.imageUrl && (
                <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-md mt-2"
                />
            )}

            <p className="text-sm text-gray-500 mt-2">
                📅 {new Date(item.createdAt.toMillis()).toLocaleString()}
            </p>

            <div className="flex justify-between mt-4">
                <button
                    onClick={() => onEdit(item)}
                    className="text-blue-500 hover:underline"
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="text-red-500 hover:underline"
                >
                    ❌ Delete
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
