
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-gradient-to-r from-pink-600 via-black to-pink-800 text-gray-100">
      {/* Centered Animated Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h1 className="text-white font-extrabold opacity-20 uppercase
          text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] animate-watermark select-none">
          WiztecBD
        </h1>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto py-10 px-6 md:px-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-white to-black mb-4 hover:scale-105 transition-transform duration-500">
            WiztecBD
          </h2>
          <p className="text-gray-200">
            Professional Real Estate Platform for buying, selling, and renting properties worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Buy</a></li>
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Rent</a></li>
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Sell</a></li>
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Agents</a></li>
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Blogs</a></li>
            <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Contact</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">Contact Us</h3>
          <p>Email: info@wiztecbd.com</p>
          <p>Phone: +880 123 456 789</p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-pink-300 transition-colors duration-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-pink-300 transition-colors duration-300"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-300 transition-colors duration-300"><FaInstagram /></a>
            <a href="#" className="hover:text-pink-300 transition-colors duration-300"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-pink-400 mt-10 py-4 text-center text-gray-200 text-sm sm:text-base">
        &copy; {new Date().getFullYear()} WiztecBD. All rights reserved.
      </div>

 
      <style>
        {`
          @keyframes watermark-fade {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(1.05); }
          }
          .animate-watermark {
            animation: watermark-fade 6s ease-in-out infinite;
          }
        `}
      </style>
    </footer>
  );
}
