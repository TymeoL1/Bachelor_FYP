import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "./config";

const storage = getStorage(app);

const uploadImage = async (file) => {
    const storageRef = ref(storage, `items/${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
};

const uploadAvatar = async (uid, file) => {
    if (!uid) throw new Error("User ID is required");
    const storageRef = ref(storage, `avatars/${uid}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
};

export { storage, uploadImage, uploadAvatar };
