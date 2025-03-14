import React from "react";
import { useNavigate } from "react-router-dom";
import bedroom from "../assets/bedroom02.jpg";
import kitchen from "../assets/kitchen04.jpg";
import decorations from "../assets/decorations.jpg";
import practicalTool from "../assets/practicalTools.jpg";
import clothes from "../assets/clothes.jpg";

const images = [
    { src: bedroom, caption: "Bedroom", category: "Bedding" },
    { src: kitchen, caption: "Kitchenware", category: "Kitchenware" },
    { src: decorations, caption: "Decorations", category: "Decoration" },
    { src: practicalTool, caption: "Practical Tool", category: "Practical Tool" },
    { src: clothes, caption: "Clothes", category: "Clothes" },
];

function PictureDisplay() {
    const navigate = useNavigate();

    const handleCategoryClick = (category) => {
        console.log(`User clicked on category: ${category}`);
        navigate(`/main?category=${category}`);
    };

    return (
        <div className="w-full px-6 mt-8">
            <div className="grid grid-cols-5 gap-4">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className="relative w-full h-[50vh] cursor-pointer"
                        onClick={() => handleCategoryClick(img.category)}
                    >
                        <img src={img.src} alt={img.caption} className="w-full h-full object-cover rounded-lg shadow-lg" />
                        <div className="absolute bottom-4 left-4 text-white text-xl font-bold px-4 py-2 rounded underline">
                            {img.caption}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PictureDisplay;
