import { getFirestore, collection, getDocs, addDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { app } from "./config";

const db = getFirestore(app);
const storage = getStorage(app);

const getUserProfile = async (uid) => {
    if (!uid) return null;
    const userDoc = await getDoc(doc(db, "users", uid));
    return userDoc.exists() ? userDoc.data() : null;
};

const updateUserProfile = async (uid, profileData) => {
    if (!uid) throw new Error("User ID is required");
    await setDoc(doc(db, "users", uid), profileData, { merge: true });
};

const getItems = async () => {
    const querySnapshot = await getDocs(collection(db, "items"));
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

const addItem = async (itemData) => {
    await addDoc(collection(db, "items"), itemData);
};

export { db, storage, getUserProfile, updateUserProfile, getItems, addItem };
