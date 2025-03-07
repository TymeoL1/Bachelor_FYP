import React from "react";
import bgImage02 from "../assets/graduation.png";

const BgImage02 = () => {
  return (
    <div
      className="absolute z-0 w-[300px] h-[300px] top-[120px] right-[100px] opacity-30"
      style={{
        backgroundImage: `url(${bgImage02})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default BgImage02;
