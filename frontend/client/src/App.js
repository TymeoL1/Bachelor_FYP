import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import DashBoard from "./pages/DashBoard";
import Post from "./pages/Post";

function App() {
    const [showPost, setShowPost] = useState(false);

    return (
        <div>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home openPost={() => setShowPost(true)} />} />
                <Route path="/dashboard" element={<DashBoard />} />
            </Routes>

            {showPost && <Post onClose={() => setShowPost(false)} />}
        </div>
    );
}

export default App;
