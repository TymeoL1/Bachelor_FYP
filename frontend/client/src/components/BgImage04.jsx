import React from "react";
import bgImage04 from "../assets/friendship.png";

const BgImage04 = () => {
  return (
    <div
      className="absolute z-0 w-[300px] h-[300px] top-[100px] items-center flex flex-col opacity-30"
      style={{
        backgroundImage: `url(${bgImage04})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default BgImage04;
