import React from "react";

const MainDish = () => {
  return (
    <div className="flex flex-col md:flex-row gap-5 items-center">
      <img
        src="dish2.png"
        alt="dish"
        className="max-w-[791px] w-full h-[550px] object-cover"
      />
      <div className="p-8 w-full">
        {/* icon */}
        <div className="flex flex-col gap-4">
          <span className=" caption uppercase tracking-widest">
            chep selection
          </span>
          <hr className="w-20" />
          <h2>Lobster trotellini</h2>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Optio
            ipsam, excepturi quia voluptatibus ab veritatis aliquid omnis
            quibusdam laborum! Ad atque praesentium quas sapiente nulla adipisci
            hic unde temporibus dolore.
          </p>
          <div className="flex gap-4">
            <h4 className=" text-[#fce7d0ad] font-light">$20</h4>
            <h4 className="text-[#fce7d0f6] font-normal">$20</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainDish;
