import { app } from "./config";
import { getAuth, signInWithPopup, OAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const auth = getAuth(app);
const db = getFirestore(app);
const provider = new OAuthProvider("microsoft.com");

const signInWithMicrosoft = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        if (!user.email.endsWith("@mumail.ie")) {
            alert("Only mumail.ie email can be used for login!");
            return;
        }

        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            createdAt: new Date(),
        });

        console.log("Login Success", user);
    } catch (error) {
        console.error("Login Failed", error);
    }
};

export { signInWithMicrosoft, auth };
