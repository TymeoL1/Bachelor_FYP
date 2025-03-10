import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Post from "./pages/Post";
import DashBoard from "./pages/DashBoard";
import SetupProfile from "./pages/SetupProfile";
import MainPage from "./pages/MainPage";

function App() {
    const [showPost, setShowPost] = useState(false);

    return (
        <div>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home openPost={() => setShowPost(true)} />} />
                <Route path="/dashboard" element={<DashBoard />} />
                <Route path="/setup-profile" element={<SetupProfile />} />
                <Route path="/post" element={<Post />} />
                <Route path="/main" element={<MainPage openPost={() => setShowPost(true)} />} />
            </Routes>

            {showPost && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                    <Post onClose={() => setShowPost(false)} />
                </div>
            )}
        </div>
    );
}

export default App;
