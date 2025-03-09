import React from "react";
import bedroom from "../assets/bedroom02.jpg";
import kitchen from "../assets/kitchen04.jpg";
import decorations from "../assets/decorations.jpg";
import practicalTool from "../assets/practicalTools.jpg";
import clothes from "../assets/clothes.jpg";

const images = [
    { src: bedroom, caption: "Bedding" },
    { src: kitchen, caption: "Kitchenware" },
    { src: decorations, caption: "Decorations" },
    { src: practicalTool, caption: "Practical Tool" },
    { src: clothes, caption: "Clothing" },
];

function PictureDisplay() {
    return (
        <div className="w-full px-6 mt-8">
            <div className="grid grid-cols-5 gap-4">
                {images.map((img, index) => (
                    <div key={index} className="relative w-full h-[50vh]">
                        <img
                            src={img.src}
                            alt={img.caption}
                            className="w-full h-full object-cover rounded-lg shadow-lg"
                        />
                        <div className="absolute bottom-4 left-4 text-white text-2xl font-extrabold px-5 py-3 rounded-lg underline">
                            {img.caption}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PictureDisplay;
