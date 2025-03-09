import React from "react";

function SearchBar({ searchKeyWord, setSearchKeyWord }) {
    return (
        <div className="relative mt-8 flex items-center gap-8 w-[700px] h-[100px]">
            <div className="flex-shrink-0 w-[150px] h-[150px]">
                <img
                    src="/MU_ICON.png"
                    alt="MU_ICON"
                    className="w-full h-full object-contain"
                />
            </div>

            <input
                type="text"
                placeholder="Looking for something?"
                value={searchKeyWord}
                onChange={(e) => setSearchKeyWord(e.target.value)}
                className="w-[500px] h-[60px] px-6 py-4 border rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
        </div>
    );
}

export default SearchBar;
