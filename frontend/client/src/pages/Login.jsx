import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithCustomToken } from "firebase/auth";
import { signInWithMicrosoft } from "../firebase/auth";
import { app } from "../firebase/config";
import WaveDivider from '../components/WaveDivider';
import ImageSlider from '../components/ImageSlider';
import LoginTitile from "../components/LoginTitile";
import LoginText from "../components/LoginText";
import BgImage01 from "../components/BgImage01";
import BgImage02 from "../components/BgImage02";
import BgImage03 from "../components/BgImage03";
import BgImage04 from "../components/BgImage04";
import { checkIfAdmin, checkUserHasPassword } from "../firebase/firestore";

const auth = getAuth(app);

function Login() {
    const navigate = useNavigate();
    const [studentId, setStudentId] = useState("");
    const [firstName, setFirstName] = useState("");
    const [sureName, setSureName] = useState("");
    const [error, setError] = useState("");

    const handleStudentLogin = async () => {
        try {
            const response = await fetch("https://api-amojftd5ga-uc.a.run.app/generateToken", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    studentId: String(studentId),
                    firstName: firstName.trim(),
                    sureName: sureName.trim()
                })
            });

            if (!response.ok) {
                throw new Error("Oops! Wrong student ID or name. Please check and enter again！");
            }

            const token = await response.text();
            await signInWithCustomToken(auth, token);

            const user = auth.currentUser;
            if (user) {
                const isAdmin = await checkIfAdmin(user.uid);
                if (isAdmin) {
                    navigate("/admin");
                } else {
                    navigate("/home");
                }
            }

            const userProfile = await checkUserHasPassword(user.uid);
            console.log("Checking user profile:", userProfile);

            if (userProfile && (!userProfile.password || userProfile.password.trim() === "")) {
                console.log("User has no password set, redirecting to Home with alert.");
                navigate("/home", { state: { showPasswordAlert: true } });
            } else {
                console.log("User has password, navigating to Home.");
                navigate("/home");
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const images = ["/bg02.jpg", "/bg03.jpg"];

    return (
        <div className="w-full flex flex-col">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 pt-4 z-10">
                <img src="/MU_ICON.png" alt="MU_ICON" className="w-auto h-16 md:h-20" />
            </div>

            <section className="relative w-full min-h-[80vh] flex flex-col justify-end">
                <ImageSlider images={images} interval={6000} />
                <div className="absolute bottom-0 w-full left-0">
                    <WaveDivider color="#f1f4ed" className="w-full absolute bottom-0 left-0 h-[30vh]" />
                </div>
            </section>


            <div className="relative w-full min-h-[100vh] bg-[#f1f4ed] flex items-center justify-center">
                <BgImage04 />
                <div className="absolute top-[350px] items-center flex flex-col ">
                    <div className="text-left">
                        <LoginTitile delay={700}>
                            <span className="text-5xl font-bold text-gray-900 drop-shadow-lg rounded-lg">Jump in now!</span>
                        </LoginTitile>
                    </div>
                </div>

                <div
                    className="absolute top-[200px] left-[200px] text-left">
                    <BgImage01 />
                    <div className="text-left">
                        <LoginTitile delay={700}>
                            <span className="text-5xl font-bold text-gray-900 drop-shadow-lg rounded-lg">W</span>hat
                        </LoginTitile>
                        <LoginText delay={1000}>Find the best second-hand products here.</LoginText>
                    </div>
                </div>

                <section className="relative z-10 w-full max-w-md p-6 flex flex-col items-center translate-y-[-90px]">
                    <input
                        type="text"
                        placeholder="Your Student ID"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md mb-2 text-black"
                    />
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md mb-2 text-black"
                    />
                    <input
                        type="text"
                        placeholder="Sure Name"
                        value={sureName}
                        onChange={(e) => setSureName(e.target.value)}
                        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md mb-4 text-black"
                    />
                    <button
                        onClick={handleStudentLogin}
                        className="w-full max-w-md bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                    >
                        Login by MU_Student ID
                    </button>
                    <button
                        onClick={signInWithMicrosoft}
                        className="w-full max-w-md bg-gray-500 text-white px-4 py-2 mt-2 rounded-md hover:bg-gray-700 transition"
                    >
                        Login by Microsoft
                    </button>
                    {error && <p className="text-red-500 mt-2">{error}</p>}
                </section>
                <BgImage03 />
                <div className="absolute top-[350px] right-[180px] text-right">
                    <div className="text-right">
                        <BgImage02 />
                        <LoginTitile delay={900}>
                            <span className="text-5xl font-bold text-gray-900 drop-shadow-lg rounded-lg">W</span>hy
                        </LoginTitile>
                        <LoginText delay={1200}>Understand the value of sustainable shopping.</LoginText>
                    </div>
                </div>

                <div className="absolute bottom-[250px] left-[500px] text-left">
                    <div className="text-left">

                        <LoginTitile delay={1000}>
                            <span className="text-5xl font-bold text-gray-900 drop-shadow-lg rounded-lg">H</span>ow
                        </LoginTitile>
                        <LoginText delay={1400}>Discover how easy it is to buy and sell pre-loved items.</LoginText>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;