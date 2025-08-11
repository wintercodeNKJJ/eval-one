import BlogHero from "@/components/BlogHero";
import Blogs from "@/components/Blogs";
import React from "react";

const Page = () => {
  return (
    <main className="flex flex-col items-center w-full gap-32">
      <BlogHero />
      <div className="flex flex-col container items-center gap-32 p-32">
        <Blogs />
      </div>
    </main>
  );
};

export default Page;
