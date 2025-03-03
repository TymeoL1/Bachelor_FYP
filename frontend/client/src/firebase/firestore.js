import { getFirestore, collection, getDocs, addDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { app } from "./config";

const db = getFirestore(app);
const storage = getStorage(app);

const getItems = async () => {
    const querySnapshot = await getDocs(collection(db, "items"));
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

const addItem = async (itemData) => {
    await addDoc(collection(db, "items"), itemData);
};

export { db, storage, getItems, addItem };
