import { useEffect, useState } from "react";
import { getAllItemsForAdmin, deleteItem, getUserProfile } from "../firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import ProductCard from "../components/ProductCard";
import ItemDetail from "./ItemDetail";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showDetail, setShowDetail] = useState(false);
    const auth = getAuth();
    const navigate = useNavigate();
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        const checkAdminStatus = async () => {
            const currentUser = auth.currentUser;
            if (!currentUser) {
                console.warn("User not logged in, redirecting...");
                navigate("/login");
                return;
            }

            try {
                const tokenResult = await currentUser.getIdTokenResult();
                const isAdminClaim = tokenResult.claims.isAdmin || false;

                if (isAdminClaim) {
                    console.log(`Admin access granted for user: ${currentUser.uid}`);
                    setIsAdmin(true);
                } else {
                    console.error(`Unauthorized access attempt by user: ${currentUser.uid}`);
                    setIsAdmin(false);
                }
            } catch (error) {
                console.error("Error checking admin status:", error);
                setIsAdmin(false);
            }
        };

        checkAdminStatus();
    }, [navigate]);

    useEffect(() => {
        if (isAdmin) {
            const fetchItems = async () => {
                const allItems = await getAllItemsForAdmin();
                const itemsWithSellerNames = await Promise.all(
                    allItems.map(async (item) => {
                        const userProfile = await getUserProfile(item.sellerId);
                        return {
                            ...item,
                            sellerNickname: userProfile?.nickname || "Unknown",
                        };
                    })
                );
                setItems(itemsWithSellerNames);
            };
            fetchItems();
        }
    }, [isAdmin]);

    const handleDeleteItem = async (id, title) => {
        const currentUser = auth.currentUser;
        if (!currentUser) {
            console.error("No user is logged in. Cannot delete item.");
            return;
        }

        console.log(`Admin [${currentUser.uid}] is deleting item: [${id}] - ${title}`);

        try {
            await deleteItem(id);
            console.log(`Item deleted successfully: [${id}] - ${title}`);

            setItems(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error(`Error deleting item: [${id}] - ${title}`, error);
        }
    }

    const handleEditItem = (item) => {
        setSelectedItem(item);
        setShowDetail(true);
    };

    const handleCloseEditor = (refresh) => {
        setShowDetail(false);
        setSelectedItem(null);
        if (refresh) {
            const fetchItems = async () => {
                const allItems = await getAllItemsForAdmin();
                const itemsWithSellerNames = await Promise.all(
                    allItems.map(async (item) => {
                        const userProfile = await getUserProfile(item.sellerId);
                        return {
                            ...item,
                            sellerNickname: userProfile?.nickname || "Unknown",
                        };
                    })
                );
                setItems(itemsWithSellerNames);
            };
            fetchItems();
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        window.location.href = "/";
    };

    if (isAdmin === null) {
        return <p>Checking access...</p>;
    }

    if (isAdmin === false) {
        return <h1 className="text-3xl font-bold text-red-500 mt-10 text-center">Access Denied</h1>;
    }
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold">Admin Panel</h1>

            <button
                onClick={handleLogout}
                className="absolute top-4 right-4 px-4 py-2 bg-red-500 text-white rounded-md"
            >
                Logout
            </button>

            <h2 className="text-2xl mt-6">Item Management</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map(item => (
                    <ProductCard
                        key={item.id}
                        item={item}
                        onEdit={handleEditItem}
                        onDelete={handleDeleteItem}
                    />
                ))}
            </div>

            {showDetail && selectedItem && (
                <ItemDetail
                    item={selectedItem}
                    onClose={(refresh) => handleCloseEditor(refresh)}
                />
            )}
        </div>
    );
}

export default AdminDashboard;
