import React from "react";

const Footer = () => {
  return (
    <div
      className="flex flex-col items-center px-3 py-24 gap-8 bg-[linear-gradient(#00000071,#00000080)] bg-center bg-cover"
      style={{
        backgroundImage: `url('bar.png')`,
      }}
    >
      <span>special offers</span>
      <hr className="w-20" />
      <div className="flex flex-col gap-2">
        <h2>Online Reservation</h2>
        <span>booking request +88-123-1234567 or fill out the order form</span>
      </div>
      <div className="flex gap-5 text-white">
        <div className="bg-[linear-gradient(#000000bb,#000000bb)] p-2">
          <input type="text" placeholder="Prenom" />
        </div>
        <div className="bg-[linear-gradient(#000000bb,#000000bb)] p-2">
          <input type="Date" placeholder="Prenom" />
        </div>
        <div className="bg-[linear-gradient(#000000bb,#000000bb)] p-2">
          <input type="time" placeholder="Prenom" />
        </div>
        <div className="bg-[linear-gradient(#000000bb,#000000bb)] p-2">
          <button className="uppercase">Book a table</button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
