import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithCustomToken } from "firebase/auth";
import { signInWithMicrosoft } from "../firebase/auth";
import { app } from "../firebase/config";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firestore";
import WaveDivider from '../components/WaveDivider';
import ImageSlider from '../components/ImageSlider';
import LoginTitile from "../components/LoginTitile";
import LoginText from "../components/LoginText";
import BgImage01 from "../components/BgImage01";
import BgImage02 from "../components/BgImage02";
import BgImage03 from "../components/BgImage03";
import BgImage04 from "../components/BgImage04";
import { checkIfAdmin } from "../firebase/firestore";

const auth = getAuth(app);

function Login() {
    const navigate = useNavigate();
    const [studentId, setStudentId] = useState("");
    const [firstName, setFirstName] = useState("");
    const [sureName, setSureName] = useState("");
    const [error, setError] = useState("");
    const [showPasswordWarning, setShowPasswordWarning] = useState(false);
    const [requiresFirstLogin, setRequiresFirstLogin] = useState(false);
    const [password, setPassword] = useState("");

    const checkStudentId = async (id) => {
        if (!id.trim()) {
            setRequiresFirstLogin(false);
            return;
        }

        try {
            const passwordRef = doc(db, `user_id/${id}`);
            const passwordDoc = await getDoc(passwordRef);

            if (passwordDoc.exists() && passwordDoc.data().password) {
                console.log("Student ID found, requires password login.");
                setRequiresFirstLogin(false);
            } else {
                console.log("No password found for this ID, showing First Name & Sure Name.");
                setRequiresFirstLogin(true);
            }
        } catch (error) {
            console.error("Error checking student ID:", error);
            setRequiresFirstLogin(true);
        }
    };

    const handleStudentLogin = async () => {
        try {
            console.log(`Logging in with student ID: ${studentId} and password.`);
    
            if (!studentId.trim()) {
                throw new Error("Please enter your Student ID.");
            }
    
            if (!requiresFirstLogin && !password.trim()) {
                throw new Error("Please enter your password.");
            }
    
            if (requiresFirstLogin) {
                console.log("First-time login detected, using generateToken.");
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
                console.log("Received token, signing in with Firebase.");
                await signInWithCustomToken(auth, token);
            } else {
                console.log("Checking user_id collection for password...");
                const passwordRef = doc(db, `user_id/${studentId}`);
                const passwordDoc = await getDoc(passwordRef);
    
                if (!passwordDoc.exists()) {
                    throw new Error("Student ID not found.");
                }
    
                const storedPassword = passwordDoc.data().password;
                console.log(`Stored password in Firestore: ${storedPassword}`);
    
                if (storedPassword !== password) {
                    throw new Error("Invalid Student ID or Password.");
                }
    
                console.log("Password match, proceeding with login.");
            }
    
            console.log("Successfully logged in. Redirecting...");
            navigate("/home");
    
        } catch (err) {
            console.error("Login error:", err.message);
            setError(err.message);
        }
    };

    const images = ["/bg02.jpg", "/bg03.jpg"];

    return (
        <div className="w-full flex flex-col">

            {showPasswordWarning && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
                        <h2 className="text-xl font-semibold mb-4 text-red-600">⚠️ Warning</h2>
                        <p className="text-gray-800">You haven't set a password yet! Please set one before continuing.</p>
                        <button
                            onClick={() => {
                                setShowPasswordWarning(false);
                                navigate("/home", { state: { showPasswordAlert: true } });
                            }}
                            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                        >
                            Set Password Now
                        </button>
                        <button
                            onClick={() => setShowPasswordWarning(false)}
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                        >
                            ✖
                        </button>
                    </div>
                </div>
            )}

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
                        onChange={(e) => {
                            setStudentId(e.target.value);
                            checkStudentId(e.target.value);
                        }}
                        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md mb-2 text-black"
                    />

                    {requiresFirstLogin ? (
                        <>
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
                        </>
                    ) : (


                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md mb-4 text-black"
                        />
                    )}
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