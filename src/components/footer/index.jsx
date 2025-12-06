import React from 'react';
import footer1 from '../../assets/footer1.svg';
import footer2 from '../../assets/footer2.svg';
import footer3 from '../../assets/footer3.svg';
import logo from '../../assets/logo.svg';
import stoke1 from '../../assets/stoke1.svg';
import stoke2 from '../../assets/stoke2.svg';
import stoke3 from '../../assets/stoke3.svg';
import payments from '../../assets/payments.svg';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

const ServiceCard = ({ iconSrc, title, description }) => (
  <div className="flex flex-col items-center text-center p-4">
    <img src={iconSrc} alt={title} className="w-16 h-16 mb-4" />
    <h3 className="font-bold text-lg mb-1">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-12">

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">

          <ServiceCard
            iconSrc={footer1}
            title="Garden Care"
            description="We are an online plant shop offering a wide range of cheap and trendy plants."
          />
          <ServiceCard
            iconSrc={footer2}
            title="Plant Renovation"
            description="We are an online plant shop offering a wide range of cheap and trendy plants."
          />
          <ServiceCard
            iconSrc={footer3}
            title="Watering Garden"
            description="We are an online plant shop offering a wide range of cheap and trendy plants."
          />

          <div className="p-4 md:p-0">
            <h3 className="font-bold text-lg mb-3">Would you like to join newsletters?</h3>
            <div className="flex mb-4">
              <input
                type="email"
                placeholder="enter your email address..."
                className="flex-grow p-3 border border-gray-300 rounded-l-md focus:outline-none text-sm"
              />
              <button className="bg-green-600 text-white font-medium px-4 rounded-r-md hover:bg-green-700 transition duration-150">
                Join
              </button>
            </div>
            <p className="text-gray-600 text-sm">
              We usually post offers and challenges in newsletter. We're your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our (green)house to yours!
            </p>
          </div>
        </div>
      </div>
      <div className="bg-green-100 bg-opacity-50 py-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0 text-sm text-gray-700">
            
            <div className="flex items-center space-x-2">
              <img src={logo} alt="GREENSHOP Logo" className="" /> 
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-green-600"><img src={stoke2} alt="" /></span> 
              <p>70 West Buckingham Ave. <br /> Farmingdale, NY 11735</p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-green-600"><img src={stoke3} alt="" /></span> 
              <p>contact@greenshop.com</p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-green-600"><img src={stoke1} alt="" /></span> 
              <p>+88 01911 717 490</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 pt-10 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b pb-8">
          <div>
            <h4 className="font-bold mb-3">My Account</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-green-600">My Account</a></li>
              <li><a href="#" className="hover:text-green-600">Our stores</a></li>
              <li><a href="#" className="hover:text-green-600">Contact us</a></li>
              <li><a href="#" className="hover:text-green-600">Career</a></li>
              <li><a href="#" className="hover:text-green-600">Specials</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Help & Guide</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-green-600">Help Center</a></li>
              <li><a href="#" className="hover:text-green-600">How to Buy</a></li>
              <li><a href="#" className="hover:text-green-600">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-green-600">Product Policy</a></li>
              <li><a href="#" className="hover:text-green-600">How to Return</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-green-600">House Plants</a></li>
              <li><a href="#" className="hover:text-green-600">Potter Plants</a></li>
              <li><a href="#" className="hover:text-green-600">Seeds</a></li>
              <li><a href="#" className="hover:text-green-600">Small Plants</a></li>
              <li><a href="#" className="hover:text-green-600">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Social Media</h4>
            <div className="flex space-x-3 text-xl mb-6">
              <a href="#" className="text-gray-600 hover:text-green-600">
                <FaFacebook />
              </a>
              <a href="#" className="text-gray-600 hover:text-green-600">
                <FaInstagram />    
            </a> 
              <a href="#" className="text-gray-600 hover:text-green-600"><FaTwitter /></a>
              <a href="#" className="text-gray-600 hover:text-green-600"><FaLinkedin /></a> 
              <a href="#" className="text-gray-600 hover:text-green-600"><FaYoutube /></a> 
            </div>
            <h4 className="font-bold mb-3">We accept</h4>
            <div className="flex flex-wrap gap-2">
              <img src={payments} alt="" className="h-5 w-auto" />
            </div>
          </div>
        </div>
        <div className="text-center text-gray-600 text-sm pt-4">
          © 2021 GreenShop. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;