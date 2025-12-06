import React from "react";
import showcase_img from "../../assets/showcase_img.png";
import { Link } from "react-router-dom";

const Showcase = () => {
  return (
    <div className="max-w-[1220px] mx-auto flex flex-col md:flex-row items-center justify-between showcase_gradient my-[20px] px-[16px] py-[30px] md:p-[40px]">
      <div className="w-auto md:w-[530px]">
        <p className="uppercase tracking-[1.3px]">Welcome to GreenShop</p>
        <h1 className="text-[30px] md:text-[62px]/[67px] font-bold uppercase">
          Let’s Make a Better <span className="text-primary">Planet</span>
        </h1>
        <p className="text-[#727272] text-[14px] my-[4px] mb-[20px]">
          We are an online plant shop offering a wide range of cheap and trendy
          plants. Use our plants to create an unique Urban Jungle. Order your
          favorite plants!
        </p>
        <Link
          to="javascript:void(0)"
          className="uppercase bg-primary text-white py-[8px] px-[26px] mt-[15px] rounded-[5px] text-[14px] mt-[6px]"
        >
          Shop Now
        </Link>
      </div>
      <div>
        <img src={showcase_img} alt="showcase" />
      </div>
    </div>
  );
};

export default Showcase;
