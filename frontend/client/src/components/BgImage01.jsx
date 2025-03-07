import React from "react";
import bgImage01 from "../assets/business.png";

const BgImage01 = () => {
  return (
    <div
      className="absolute z-0 w-[300px] h-[300px] top-[150px] left-[150px] opacity-30"
      style={{
        backgroundImage: `url(${bgImage01})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default BgImage01;
