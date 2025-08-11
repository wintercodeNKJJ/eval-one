import Link from "next/link";
import React from "react";

const Blogs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">
      {[
        {
          img: "dish1.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish2.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish3.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish4.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish2.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish3.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish1.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish2.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish2.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish3.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
        {
          img: "dish1.png",
          title: "lorem condimentum id libero orci",
          desc: "Aliquet elementum ultricies est lorem sit facucibus",
          link: "/",
        },
      ].map((blog, i) => {
        return (
          <div className="flex flex-col gap-4">
            <img
              src={blog.img}
              alt=""
              className="h-[250px] w-full object-cover"
            />
            <h4 className=" font-normal">{blog.title}</h4>
            <p>{blog.desc}</p>
            <Link
              href={blog.link}
              className="text-red-700 border-b border-dashed border-white w-fit"
            >
              Readmore
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Blogs;
