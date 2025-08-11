import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className=" fixed top-0 w-full flex justify-between items-center bg-[linear-gradient(#00000071,#00000071)] p-5">
      <h4>Discovery</h4>
      <div className="flex gap-9 uppercase font-bold">
        {[
          {
            title: "Home",
            link: "/",
          },
          {
            title: "About us",
            link: "/about",
          },
          {
            title: "Blog",
            link: "/blog",
          },
          {
            title: "Menu",
            link: "/menu",
          },
          {
            title: "Pages",
            link: "/pages",
          },
          {
            title: "Contact",
            link: "/contact",
          },
        ].map((link, i) => {
          return <Link href={link.link}>{link.title}</Link>;
        })}
      </div>
      <button className="px-6 py-3 bg-[#fce7d0ad] text-white uppercase rounded-lg">
        BOOK A TABLE
      </button>
    </div>
  );
};

export default Navbar;
