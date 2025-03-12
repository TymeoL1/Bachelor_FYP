import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Post from "./pages/Post";
import DashBoard from "./pages/DashBoard";
import SetupProfile from "./pages/SetupProfile";
import MainPage from "./pages/MainPage";
import Menu from "./components/Menu";
import Message from "./pages/Message";
import ChatList from "./pages/ChatList";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
    const [showPost, setShowPost] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const openPost = () => setShowPost(true);
    const closePost = () => setShowPost(false);
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    return (
        <div>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home openPost={openPost} toggleSidebar={toggleSidebar} />} />
                <Route path="/dashboard" element={<DashBoard openPost={openPost} toggleSidebar={toggleSidebar} />} />
                <Route path="/main" element={<MainPage openPost={openPost} toggleSidebar={toggleSidebar} />} />
                <Route path="/mainpage" element={<MainPage openPost={openPost} toggleSidebar={toggleSidebar} />} />
                <Route path="/setup-profile" element={<SetupProfile />} />
                <Route path="/message/:sellerId" element={<Message />} />
                <Route path="/chat" element={<ChatList />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/dashboard" element={<DashBoard />} />
            </Routes>

            {showPost && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                    <Post onClose={closePost} />
                </div>
            )}

            {isSidebarOpen && (
                <Menu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            )}
        </div>
    );
}

export default App;
