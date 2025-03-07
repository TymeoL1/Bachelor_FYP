import React from "react";
import bgImage03 from "../assets/couple.png";

const BgImage03 = () => {
  return (
    <div
      className="absolute z-0 w-[300px] h-[300px] bottom-[100px] left-[1200px] opacity-30"
      style={{
        backgroundImage: `url(${bgImage03})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default BgImage03;
