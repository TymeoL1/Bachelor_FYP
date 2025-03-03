import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithCustomToken } from "firebase/auth";
import { signInWithMicrosoft } from "../firebase/auth";
import { app } from "../firebase/config";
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
                throw new Error("学号或姓名错误，请重新输入！");
            }

            const token = await response.text();
            await signInWithCustomToken(auth, token);
            navigate("/home");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Welcome to MU second hand market</h2>

            <input
                type="text"
                placeholder="Your Student ID"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
            />
            <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Sure Name"
                value={sureName}
                onChange={(e) => setSureName(e.target.value)}
            />
            <button onClick={handleStudentLogin}>Login by Student ID</button>
            <button onClick={signInWithMicrosoft}>Login by Microsoft</button>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default Login;
