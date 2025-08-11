import React from "react";

const Menu = () => {
  return (
    <div className="flex flex-col gap-9 items-center w-full py-10">
      <span>choose best menus</span>
      <h4>kaffen popular menu</h4>
      <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-8 p-4">
        {/* 12 time */}
        {[
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
          {
            title: "Chicken",
            subtitle: "Sed up Perpered Soupe",
            price: 14.95,
          },
        ].map((item, i) => {
          return (
            <div className="flex flex-col gap-2">
              <span className="caption uppercase font-black tracking-widest">
                {item.title}
              </span>
              <p>{item.subtitle}</p>
              <div className="flex w-full items-center gap-3">
                <hr className=" border-b border-white w-full border-dashed" />
                <p>{item.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
