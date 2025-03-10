import React from "react";

function ProductCard({ item, onEdit, onDelete }) {
    const handleDelete = () => {
        const confirmDelete = window.confirm(`Are you sure you want to delete "${item.title}"?`);
        if (confirmDelete) {
            onDelete(item.id);
        }
    };

    return (
        <div className="border rounded-lg shadow-md p-4 w-full min-h-[24rem] bg-white flex flex-col justify-between">
            <h2 className="text-xl font-semibold truncate">
                {item.isFree && <span className="text-red-500">🎁 </span>}
                {item.title}
            </h2>

            <p className="text-gray-600 line-clamp-3">{item.description}</p>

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
