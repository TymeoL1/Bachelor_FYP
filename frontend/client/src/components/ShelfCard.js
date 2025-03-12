import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import countryFlags from "../assets/countryFlags";

function ShelfCard({ item, onClose }) {
    const navigate = useNavigate();
    const auth = getAuth();
    const [userUid, setUserUid] = useState(null);
    const [sellerUid, setSellerUid] = useState(null);
    const [isSeller, setIsSeller] = useState(false);
    const [sellerInfo, setSellerInfo] = useState({ nickname: "Unknown", nationality: "Not specified" });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                console.log("✅ Logged in User UID:", user.uid);
                setUserUid(user.uid);
            } else {
                setUserUid(null);
            }
        });

        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (item && item.sellerId) {
            console.log("📌 Found seller ID from item:", item.sellerId);
            setSellerUid(item.sellerId);
            if (item.seller) {
                setSellerInfo({
                    nickname: item.seller.nickname || "Unknown",
                    nationality: item.seller.nationality || "Not specified",
                });
            }
        }
    }, [item]);

    useEffect(() => {
        if (userUid && sellerUid) {
            console.log("🔍 Checking seller identity:", userUid, "vs", sellerUid);
            setIsSeller(userUid === sellerUid);
        }
    }, [userUid, sellerUid]);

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

                
                {sellerUid && (
                    <div className="mt-4 p-4 border-t">
                        <h3 className="text-lg font-semibold mb-2">Seller Information</h3>
                        <div className="flex items-center space-x-4">
                            
                            <img
                                src={item.seller?.avatar || "/default-avatar.png"}
                                alt={sellerInfo.nickname}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                
                                <p className="font-bold">{sellerInfo.nickname}</p>

                                <div className="flex items-center space-x-2">
                                    {countryFlags[sellerInfo.nationality] ? (
                                        <img
                                            src={countryFlags[sellerInfo.nationality]}
                                            alt={sellerInfo.nationality}
                                            className="w-6 h-4 object-cover"
                                        />
                                    ) : (
                                        <span>🌍</span>
                                    )}
                                    <p className="text-sm text-gray-600">{sellerInfo.nationality}</p>
                                </div>
                            </div>
                        </div>

                        {!isSeller && userUid && (
                            <button
                                onClick={() => navigate(`/message/${sellerUid}`)}
                                className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700"
                            >
                                💬 Chat with Seller
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ShelfCard;
