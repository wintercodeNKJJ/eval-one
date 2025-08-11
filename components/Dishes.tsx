import React from "react";

const Dishes = () => {
  return (
    <div className="w-full flex flex-col items-center gap-5">
      <div className="flex flex-col gap-7 w-full max-w-md justify-center items-center text-center">
        <span className="caption uppercase tracking-widest">
          special offers
        </span>
        <hr className="w-20" />
        <h2>Best Special Menu</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 w-full gap-8">
        {[
          {
            img: "dish1.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish2.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish3.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish4.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish5.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish4.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish5.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish2.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish3.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
          {
            img: "dish4.png",
            title: "Greek salad",
            desc: "accommodate with our special salad and grapes Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum odit",
            price: 39,
          },
        ].map((dish, i) => {
          return (
            <div className="flex flex-col gap-2 items-center">
              <img
                src={dish.img}
                alt={dish.title}
                className="w-full h-96 object-cover"
              />
              <h5>{dish.title}</h5>
              <p className=" text-center">{dish.desc}</p>
              <p className="text-[#fce7d0ad]">${dish.price.toFixed(2)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dishes;
