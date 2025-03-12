import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { sendMessage, listenForMessages } from "../firebase/firestore";

function Message() {
    const { sellerId } = useParams();
    const auth = getAuth();
    const user = auth.currentUser;
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [receiverId, setReceiverId] = useState(null);

    useEffect(() => {
        if (!sellerId || !user) {
            console.error("Error: Missing sellerId or user");
            return;
        }

        console.log("🔍 Checking sellerId:", sellerId);

        if (sellerId !== "undefined") {
            setReceiverId(sellerId);
        } else {
            console.error("Error: Invalid sellerId (undefined)");
        }
    }, [sellerId, user]);

    useEffect(() => {
        if (!receiverId || !user) return;

        console.log("📡 Listening for messages between:", user.uid, receiverId);

        let unsubscribe = listenForMessages(user.uid, receiverId, setMessages);

        return () => {
            if (typeof unsubscribe === "function") {
                unsubscribe();
            }
        };
    }, [receiverId, user]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !receiverId || receiverId === "undefined") {
            console.error("Cannot send message: missing text or receiverId");
            return;
        }

        console.log("Sending message to:", receiverId);

        await sendMessage(user.uid, receiverId, newMessage);
        setNewMessage("");
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold">Chat between {user.uid}_{receiverId || "Unknown"}</h2>
            <div className="chat-box border p-4 h-80 overflow-auto">
                {messages.map((msg) => (
                    <p key={msg.id} className={msg.senderId === user.uid ? "text-right" : "text-left"}>
                        <span className="px-2 py-1 bg-gray-200 rounded-lg">{msg.text}</span>
                    </p>
                ))}
            </div>
            <div className="flex mt-2">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-grow p-2 border rounded-l"
                    placeholder="Type your message..."
                />
                <button 
                    onClick={handleSendMessage} 
                    className="p-2 bg-blue-500 text-white rounded-r"
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default Message;
