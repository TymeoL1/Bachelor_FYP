import { getFirestore, collection, getDocs, addDoc, doc, getDoc, setDoc, query, orderBy, onSnapshot, deleteDoc} from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { app } from "./config";

const db = getFirestore(app);
const storage = getStorage(app);

/*user info */
const getUserProfile = async (uid) => {
    if (!uid) return null;
    try {
        const userDoc = await getDoc(doc(db, "users", uid));
        return userDoc.exists() ? userDoc.data() : null;
    } catch (error) {
        console.error("Error fetching user profile:", error);
        return null;
    }
};


const updateUserProfile = async (uid, profileData) => {
    if (!uid) throw new Error("User ID is required");
    await setDoc(doc(db, "users", uid), profileData, { merge: true });
};

/*
shelves*/
const getItems = async () => {
    const querySnapshot = await getDocs(collection(db, "items"));
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

/*add items*/
const addItem = async (itemData) => {
    await addDoc(collection(db, "items"), itemData);
};

/*send message*/
const sendMessage = async (senderId, receiverId, messageText) => {
    if (!senderId || !receiverId || receiverId === "undefined" || !messageText.trim()) {
        console.error("Error: sendMessage missing parameters", senderId, receiverId, messageText);
        return;
    }

    console.log(`Storing message in Firestore - Sender: ${senderId}, Receiver: ${receiverId}, Text: ${messageText}`);

    const chatId = await getChatId(senderId, receiverId);
    if (!chatId) {
        console.error("Error: Failed to generate chatId");
        return;
    }

    const messageRef = collection(db, "chats", chatId, "messages");

    await addDoc(messageRef, {
        senderId,
        receiverId,
        text: messageText,
        timestamp: new Date(),
    });
    
    console.log(`Message stored successfully in Firestore - Chat ID: ${chatId}`);
    console.log("Message sent successfully to:", receiverId);
};


const getChatId = async (user1, user2) => {
    if (!user1 || !user2 || user1 === "undefined" || user2 === "undefined") {
        console.error("Error: getChatId received an undefined user:", user1, user2);
        return null;
    }

    const chatId = user1 < user2 ? `${user1}_${user2}` : `${user2}_${user1}`;
    console.log("Generated chat ID:", chatId);

    const chatRef = doc(db, "chats", chatId);
    const chatSnap = await getDoc(chatRef);

    if (!chatSnap.exists()) {
        await setDoc(chatRef, { participants: [user1, user2], createdAt: new Date() });
    }

    return chatId;
};

const listenForMessages = (senderId, receiverId, callback) => {
    if (!senderId || !receiverId) {
        console.error("Error: listenForMessages received undefined sender or receiver:", senderId, receiverId);
        return () => {};
    }

    return getChatId(senderId, receiverId).then(chatId => {
        if (!chatId) {
            console.error("Error: Failed to get chatId");
            return () => {};
        }

        const messagesRef = collection(db, "chats", chatId, "messages");
        const q = query(messagesRef, orderBy("timestamp", "asc"));

        return onSnapshot(q, (snapshot) => {
            const messages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            callback(messages);
        });
    });
};

const checkIfAdmin = async (uid) => {
    if (!uid) return false;
    const userDoc = await getDoc(doc(db, "user_id", uid));
    return userDoc.exists() && userDoc.data().role === "admin";
};

const getAllItemsForAdmin = async () => {
    try {
        const itemsSnapshot = await getDocs(collection(db, "items"));
        return itemsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching all items:", error);
        return [];
    }
};

const deleteItem = async (itemId) => {
    try {
        await deleteDoc(doc(db, "items", itemId));
        console.log("Item deleted:", itemId);
    } catch (error) {
        console.error("Error deleting item:", error);
    }
};

const checkUserHasPassword = async (uid) => {
    if (!uid) return null;
    try {
        const userRef = doc(db, "user_id", uid);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
            const userData = userDoc.data();

            if (!userData.password) {
                console.log("Password not found, updating user...");
                await setDoc(userRef, { password: "" }, { merge: true });
                return { ...userData, password: "" };
            }

            return userData;
        } else {
            console.log("Creating new user document...");
            await setDoc(userRef, { password: "" });
            return { password: "" };
        }
    } catch (error) {
        console.error("Error! ensuring user has password:", error);
        return null;
    }
};

export { db, storage, getUserProfile, updateUserProfile, getItems, addItem, sendMessage, listenForMessages, checkIfAdmin, getAllItemsForAdmin, deleteItem, checkUserHasPassword};
