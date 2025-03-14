import { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import { uploadAvatar } from "../firebase/storage";
import { updateUserProfile } from "../firebase/firestore";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firestore";

function SetupProfile({ closeProfile, user }) {
    const auth = getAuth();
    const [password, setPassword] = useState("");
    const [isPasswordEditable, setIsPasswordEditable] = useState(false);

    const countryList = [
        { name: "United States", code: "US" },
        { name: "China", code: "CN" },
        { name: "France", code: "FR" },
        { name: "Germany", code: "DE" },
        { name: "United Kingdom", code: "GB" },
        { name: "Japan", code: "JP" },
        { name: "Canada", code: "CA" },
        { name: "India", code: "IN" },
        { name: "Australia", code: "AU" },
        { name: "Ireland", code: "IE" }
    ];

    // Pre-populate user information
    const [nickname, setNickname] = useState(user?.nickname || "");
    const [country, setCountry] = useState(user?.country || "");
    const [avatar, setAvatar] = useState(null);
    const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (user) {
            setNickname(user.nickname || "");
            setCountry(user.country || "");
            setAvatarUrl(user.avatarUrl || "");
            setPassword(user.password || "");
        }
    }, [user]);

    const handleSubmit = async () => {
        if (!nickname || !country) {
            alert("Please fill in all the details!");
            return;
        }

        setUploading(true);
        try {
            const currentUser = auth.currentUser;
            if (!currentUser) throw new Error("User not detected. Please log in again.");

            let newAvatarUrl = avatarUrl;
            if (avatar) {
                newAvatarUrl = await uploadAvatar(currentUser.uid, avatar);
            }

            await setDoc(doc(db, `user_id/${currentUser.uid}`),
                { password: isPasswordEditable ? password : user.password || "" },
                { merge: true }
            );

            await updateUserProfile(currentUser.uid, {
                nickname,
                country,
                avatarUrl: newAvatarUrl
            });

            await updateUserProfile(currentUser.uid, {
                nickname,
                country,
                avatarUrl: newAvatarUrl,
                password: isPasswordEditable ? password : user.password || ""
            });

            alert("Profile updated successfully!");
            closeProfile();

        } catch (error) {
            console.error("Update failed", error);
            alert("Something went wrong. Please try again!");
        }
        setUploading(false);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
                <h1 className="text-2xl font-bold mb-4 text-center">Edit Personal Info</h1>

                {/* preview adv */}
                {avatarUrl && (
                    <img
                        src={avatarUrl}
                        alt="User Avatar"
                        className="w-24 h-24 rounded-full border border-gray-300 shadow-md mx-auto mb-4"
                    />
                )}

                {/* username */}
                <input
                    type="text"
                    placeholder="Username"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                />

                {/* national */}
                <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md mt-3"
                >
                    <option value="" disabled>Select your country</option>
                    {countryList.map((c) => (
                        <option key={c.code} value={c.name}>
                            {c.name}
                        </option>
                    ))}
                </select>

                {/* upload adv */}
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAvatar(e.target.files[0])}
                    className="w-full px-3 py-2 border rounded-md mt-3"
                />

                {/* set Password */}
                <div className="relative flex items-center mt-3">
                    <input
                        type="password"
                        placeholder="Set a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md"
                        disabled={!isPasswordEditable}
                    />
                    <button
                        onClick={() => setIsPasswordEditable(!isPasswordEditable)}
                        className="absolute right-3 text-gray-500 hover:text-gray-800"
                    >
                        ✏️
                    </button>
                </div>

                {/* submit*/}
                <button
                    onClick={handleSubmit}
                    disabled={uploading}
                    className="w-full mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition"
                >
                    {uploading ? "Uploading..." : "Save"}
                </button>
                {/* close*/}
                <button
                    onClick={closeProfile}
                    className="w-full mt-3 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700 transition"
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export default SetupProfile;
