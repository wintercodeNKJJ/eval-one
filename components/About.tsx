import React from "react";

const About = () => {
  return (
    <div className="flex gap-6 items-center justify-center w-full flex-col md:flex-row p-4">
      <div className="w-full flex gap-5 justify-center">
        <div className="flex flex-col gap-5 w-full max-w-64 pb-12">
          <img
            src="dish1.png"
            alt="dish"
            className="h-64 aspect-square object-cover"
          />
          <img
            src="dish2.png"
            alt="dish"
            className="h-64 aspect-square object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 w-full max-w-64 pt-12">
          <img
            src="dish3.png"
            alt="dish"
            className="h-64 aspect-square object-cover"
          />
          <img
            src="dish4.png"
            alt="dish"
            className="h-64 aspect-square object-cover"
          />
        </div>
      </div>
      <div className="w-full flex flex-col gap-6">
        <span className="caption uppercase tracking-widest">
          popular cathegories
        </span>
        <h4>Choose your Best Food From Categories</h4>
        <p>
          Sed your possibilities under ommnie is to restaur error accumition
          doloramque landraum troma um aperiam asue pasq que insantoum sed your
          possibilities under ommnie is to restaur error accumition doloramque
          landraum troma um aperiam asue pasq que insantoum Sed your
          possibilities under ommnie is to restaur error accumition
        </p>
        <div className="flex gap-4 items-center">
          <button className="px-6 py-3 bg-[#fce7d0ad] text-white uppercase rounded-lg">
            Explore more categories
          </button>
          <a href={"/menu"} className="text-[#FCE7D0]">
            +880 123456789
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
