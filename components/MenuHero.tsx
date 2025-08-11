import Link from "next/link";
import React from "react";

const MenuHero = () => {
  return (
    <div className="flex flex-col w-full justify-center items-center h-[70vh] bg-[linear-gradient(#00000071,#00000071),url('/dish5.png')] bg-no-repeat bg-cover bg-center">
      <div className="flex flex-col gap-7 w-full max-w-md justify-center items-center text-center">
        <p>Delicious dishes for you</p>
        <hr className="w-20" />
        <h1>Welcome to our Lisboa RESTAURANT</h1>
      </div>
    </div>
  );
};

export default MenuHero;
