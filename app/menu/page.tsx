import Dishes from "@/components/Dishes";
import MainDish from "@/components/MainDish";
import MenuHero from "@/components/MenuHero";
import React from "react";

const Page = () => {
  return (
    <main className="flex flex-col w-full items-center gap-32 pb-32">
      <MenuHero />
      <div className=" container flex flex-col gap-32">
        <Dishes />
        <MainDish />
        <Dishes />
      </div>
    </main>
  );
};

export default Page;
