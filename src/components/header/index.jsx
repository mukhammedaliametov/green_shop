import React from "react";
import logo from "../../assets/logo.svg";
import { Link, NavLink } from "react-router-dom";
import { FiShoppingCart, FiLogIn } from "react-icons/fi";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { LuMenu } from "react-icons/lu";
import { useSelector } from "react-redux"; // <-- qo'shildi

const Header = () => {

  // COUNTLAR (sizning strukturangizga mos)
  const cartCount = useSelector((state) => state.cart?.length || 0);
  const wishlistCount = useSelector((state) => state.wishlist?.length || 0);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Shop", link: "javascript:void(0)" },
    { name: "Plant Care", link: "javascript:void(0)" },
    { name: "Blogs", link: "javascript:void(0)" },
  ];

  return (
    <div className="sticky top-0 border-b-[.3px] border-[#46A35880] bg-white py-[15px] md:py-0 z-999">
      <div className="max-w-[1220px] mx-auto px-[16px] xl:px-0 flex items-center justify-between w-fi">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>
        <nav className="hidden md:flex gap-[40px]">
          {navItems.map((item, index) => (
            <NavLink to={item.link} key={index} className='text-[#3D3D3D] py-[20px] first:border-b-2 border-primary'>
              {item.name}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-[20px] text-[20px]"> 
          <IoSearchOutline className="hidden sm:block text-[22px]" />

          <Link to="/cart" className="relative">
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-[15px] h-[15px] text-white rounded-full flex justify-center items-center bg-primary text-[12px]">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/wishlist" className="relative">
            <FaRegHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-[15px] h-[15px] text-white rounded-full flex justify-center items-center bg-primary text-[12px]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/" className="hidden lg:flex items-center gap-[6px] text-[15px] bg-primary py-[6px] px-[15px] rounded-[10px] text-white ml-[-3px] cursor-pointer hover:opacity-90">
            <FiLogIn /> Login
          </Link>
          <div className="block md:hidden text-[22px]">
            <LuMenu />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
