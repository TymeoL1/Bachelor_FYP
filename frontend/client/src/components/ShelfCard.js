import React from "react";
import countryFlags from "../assets/countryFlags";

function ShelfCard({ item, onClose }) {
    if (!item) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl"
                >
                    ✖
                </button>

                <h2 className="text-2xl font-bold mb-4 text-center">{item.title}</h2>

                {item.imageUrl && (
                    <div className="flex justify-center mb-4">
                        <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-48 h-48 object-cover rounded-md"
                        />
                    </div>
                )}

                <p className="text-gray-700 mb-2"><strong>Description:</strong> {item.description}</p>
                <p className="text-gray-700 mb-2"><strong>Category:</strong> {item.category || "N/A"}</p>
                {item.isFree && <p className="text-green-600 font-bold">🎁 Free Item</p>}

                {item.seller && (
                    <div className="mt-4 p-4 border-t">
                        <h3 className="text-lg font-semibold mb-2">Seller Information</h3>
                        <div className="flex items-center space-x-4">
                            <img
                                src={item.seller.avatar || "/default-avatar.png"}
                                alt={item.seller.nickname || "Seller"}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-bold">{item.seller.nickname || "Unknown"}</p>
                                <div className="flex items-center space-x-2">
                                    {countryFlags[item.seller.nationality] ? (
                                        <img
                                            src={countryFlags[item.seller.nationality]}
                                            alt={item.seller.nationality}
                                            className="w-6 h-4 object-cover"
                                        />
                                    ) : (
                                        <span>🌍</span>
                                    )}
                                    <p className="text-sm text-gray-600">{item.seller.nationality || "Not specified"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ShelfCard;
