import React from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "../assets/search.png";
import DOMPurify from "dompurify";

function SearchBar({ searchKeyWord, setSearchKeyWord }) {
    const navigate = useNavigate();

    const sanitizeInput = (input) => {
        let sanitized = DOMPurify.sanitize(input);
        sanitized = sanitized.replace(/'|--/g, "");
        return sanitized;
    };

    const handleSearch = () => {
        const sanitizedKeyword = sanitizeInput(searchKeyWord);
        console.log(`Secure search for keyword: ${sanitizedKeyword}`);

        if (sanitizedKeyword.trim()) {
            navigate(`/mainpage?search=${encodeURIComponent(sanitizedKeyword)}`);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="relative mt-8 flex items-center gap-8 w-[700px] h-[100px]">
            <div className="flex-shrink-0 w-[150px] h-[150px]">
                <img
                    src="/MU_ICON.png"
                    alt="MU_ICON"
                    className="w-full h-full object-contain"
                />
            </div>

            <div className="relative w-[500px]">
                <input
                    type="text"
                    placeholder="Looking for something?"
                    value={searchKeyWord}
                    onChange={(e) => setSearchKeyWord(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full h-[60px] px-6 py-4 border rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button onClick={handleSearch} className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <img src={SearchIcon} alt="Search" className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
}

export default SearchBar;
