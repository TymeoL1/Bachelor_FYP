import React, { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import { db } from "../firebase/firestore";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function ChatList() {
    const auth = getAuth();
    const user = auth.currentUser;
    const navigate = useNavigate();
    const [chats, setChats] = useState([]);

    useEffect(() => {
        if (!user) return;

        const fetchChats = async () => {
            const chatRef = collection(db, "chats");
            const q = query(chatRef, where("participants", "array-contains", user.uid));
            const chatDocs = await getDocs(q);

            const chatData = chatDocs.docs.map(doc => {
                const otherUserId = doc.data().participants.find(id => id !== user.uid);
                return { 
                    id: doc.id, 
                    otherUserId 
                };
            });

            setChats(chatData);
        };

        fetchChats();
    }, [user]);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold">Your Chats</h2>
            <ul className="mt-4 space-y-4">
                {chats.length > 0 ? (
                    chats.map(chat => (
                        <li
                            key={chat.id}
                            className="p-3 border rounded-md cursor-pointer hover:bg-gray-100"
                            onClick={() => navigate(`/message/${chat.otherUserId}`)}
                        >
                            Chat between {user.uid}_{chat.otherUserId}
                        </li>
                    ))
                ) : (
                    <p className="text-gray-600">No chats available</p>
                )}
            </ul>
        </div>
    );
}

export default ChatList;
