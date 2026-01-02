import React from "react";
import { Link } from "react-router";
const secureimg = '/assets/img/secure.png';
const agelimitimg = '/assets/img/18plus.png';
const gamecareicon = '/assets/img/gamecare.png';
const gticon = '/assets/img/gt.png';
const WeSupportIcon = '/assets/img/wp_support.webp';



const Footer = () => {
  return (
    <>
      <footer className=" lg:bg-black max-lg:pt-[30px] h-[2rem] text-[12px] flex justify-center items-center max-lg:pb-6">
      
        <div className="text-center max-lg:text-[12px] max-md:mt-1 lg:text-white text-white">
         Rules & Regulations © 2023
        </div>
      </footer>
      <Link to="" className="fixed right-[4%] bottom-[6%] z-[20]">
        <img src={WeSupportIcon} alt="whatsapp" className="w-[75px] zoom-icon" />
      </Link>
    </>
    
  );
};

export default Footer;
