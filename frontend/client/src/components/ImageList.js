import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Bedding_page from "../assets/bedroom01.jpg";
import Kitchen_page from "../assets/kitchen03.jpg";
import Tool_page from "../assets/practicalTools.jpg";
import Decoration_page from "../assets/decorations.jpg";
import Clothes_page from "../assets/clothes.jpg";

const ImageList = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const category = searchParams.get("category") || "";

    const images = [
        { src: Bedding_page, alt: "Bedding", label: "Bedding" },
        { src: Kitchen_page, alt: "Kitchenware", label: "Kitchenware" },
        { src: Decoration_page, alt: "Decoration", label: "Decoration" },
        { src: Tool_page, alt: "Practical Tool", label: "Practical Tool" },
        { src: Clothes_page, alt: "Clothes", label: "Clothing" },
    ];

    const filteredImages = category
        ? images.filter(image => image.alt.toLowerCase() !== category.toLowerCase()).slice(0, 4)
        : images;

    return (
        <div className="flex space-x-6">
            {filteredImages.map((image, index) => (
                <div
                    key={index}
                    className="flex flex-col items-start cursor-pointer"
                    onClick={() => navigate(`/mainpage?category=${image.alt}`)}
                >
                    <img
                        src={image.src}
                        alt={image.alt}
                        className="w-40 h-28 sm:w-48 sm:h-32 md:w-56 md:h-40 lg:w-64 lg:h-48 object-cover rounded-md transition-transform transform hover:scale-110"
                    />
                    <p className="text-left text-sm font-semibold underline decoration-1 underline-offset-4">
                        {image.label}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default ImageList;
