import { useState } from "react";
import { getAuth } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { uploadImage } from "../firebase/storage";
import { db } from "../firebase/firestore";

function SetupProfile({ closeProfile }) {
    const auth = getAuth();
    const [nickname, setNickname] = useState("");
    const [country, setCountry] = useState("");
    const [avatar, setAvatar] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleSubmit = async () => {
        if (!nickname || !country || !avatar) {
            alert("请填写所有信息并上传头像！");
            return;
        }

        setUploading(true);
        try {
            const user = auth.currentUser;
            if (!user) throw new Error("未检测到用户，请重新登录");

            const avatarUrl = await uploadImage(avatar);

            await setDoc(doc(db, "users", user.uid), {
                nickname,
                country,
                avatarUrl,
                createdAt: new Date(),
            });

            alert("设置成功！");
            closeProfile();
        } catch (error) {
            console.error("设置失败", error);
            alert("设置失败，请重试！");
        }
        setUploading(false);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
                <h1 className="text-2xl font-bold mb-4 text-center">编辑个人信息</h1>
                <input
                    type="text"
                    placeholder="昵称"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                />
                <input
                    type="text"
                    placeholder="国籍"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                />
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAvatar(e.target.files[0])}
                    className="w-full px-3 py-2 border rounded-md"
                />
                <button 
                    onClick={handleSubmit} 
                    disabled={uploading} 
                    className="w-full mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition"
                >
                    {uploading ? "上传中..." : "提交"}
                </button>
                <button 
                    onClick={closeProfile} 
                    className="w-full mt-3 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700 transition"
                >
                    关闭
                </button>
            </div>
        </div>
    );
}

export default SetupProfile;
