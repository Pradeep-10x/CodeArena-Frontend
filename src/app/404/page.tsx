import React from "react";
import LetterGlitch from "@/components/404page";
const page = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="text-neon z-10 text-4xl font-mono font-bold absolute top-50 left-50 text-glow tracking-widest">
        PAGE NOT FOUND
      </h1>
      <LetterGlitch
        glitchColors={["#00FFC2", "#0A0A0F", "#FF3366"]}
        glitchSpeed={50}
        centerVignette={true}
        outerVignette={true}
        smooth={true}
      />
    </div>
  );
};

export default page;
