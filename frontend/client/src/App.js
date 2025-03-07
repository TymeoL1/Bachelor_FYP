import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Post from "./pages/Post";
import DashBoard from "./pages/DashBoard";
import SetupProfile from "./pages/SetupProfile";

function App() {
    const [showPost, setShowPost] = useState(false);

    return (
        <div>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home openPost={() => setShowPost(true)} />} />
                <Route path="/dashboard" element={<DashBoard />} />
                <Route path="/setup-profile" element={<SetupProfile />} />
            </Routes>

            {showPost && (
                <div className="overlay">
                    <div className="overlay-content">
                        <button onClick={() => setShowPost(false)}>Close</button>
                        <Post />
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
