import React from "react";

const Services = () => {
  return (
    <div className="flex gap-5 flex-col md:flex-row p-4">
      {/* 3 time */}
      {[
        {
          title: "Restaurant Menu",
          icon: "none",
          img: "restaurant.png",
        },
        {
          title: "Restaurant Menu",
          icon: "none",
          img: "bar.png",
        },
        {
          title: "Restaurant Menu",
          icon: "none",
          img: "wine.png",
        },
      ].map((service, i) => {
        return (
          <div
            className="h-60 w-full p-5 aspect-square bg-center bg-cover"
            style={{
              backgroundImage: `linear-gradient(#00000071,#00000071),url('${service.img}')`,
            }}
          >
            <div className="flex flex-col w-full justify-center items-center border-[1px] border-[#fce7d0ad] h-full">
              {/* icon */}
              <h5>Restaurant Menu</h5>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Services;
