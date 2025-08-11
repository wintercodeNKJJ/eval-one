import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col w-full justify-center items-center h-screen bg-[linear-gradient(#00000071,#00000071),url('/dish3.png')] bg-no-repeat bg-cover bg-center">
      <div className="flex flex-col gap-7 w-full max-w-md justify-center items-center text-center">
        <h1>Welcome to our Lisboa RESTAURANT</h1>
        <p>
          The sizzle of the hot skillet dance in the ain, testing your services
          as fragrant clouds of spices rise like wisps of culinary poetry
        </p>
        <div className="flex gap-4 justify-center items-center">
          <button className="px-6 py-3 bg-[#fce7d0ad] text-white uppercase rounded-lg">
            Book a table
          </button>
          <Link href={"/menu"} className="text-[#FCE7D0] uppercase">
            Open Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
