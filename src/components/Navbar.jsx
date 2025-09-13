import React from 'react'


import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [favourite, setFavourite] = useState(false);

  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Left: Logo + Links */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 
                       bg-clip-text text-transparent animate-textGlow cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            WiztecBD
          </Link>

          {/* Desktop menu */}
          <ul className="hidden md:flex gap-6 text-gray-700 dark:text-gray-300 font-medium">
            <li><Link to="/buy" className="hover:text-purple-600 transition">Buy</Link></li>
            <li><Link to="/rent" className="hover:text-purple-600 transition">Rent</Link></li>
            <li><Link to="/sell" className="hover:text-purple-600 transition">Sell</Link></li>
            <li><Link to="/agents" className="hover:text-purple-600 transition">Agents</Link></li>
            <li><Link to="/blogs" className="hover:text-purple-600 transition">Blogs</Link></li>
            <li><Link to="/contact" className="hover:text-purple-600 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Right: Favourite + Login + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Favourite Icon */}
          <button
            onClick={() => setFavourite(!favourite)}
            className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-label="Toggle Favourite"
          >
            {favourite ? (
              <HeartSolid className="h-6 w-6 text-red-500" />
            ) : (
              <HeartOutline className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="hidden md:inline-block bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Login
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 dark:text-gray-300"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <ul className="flex flex-col p-4 gap-2 text-gray-700 dark:text-gray-300 font-medium">
            <li><Link to="/buy" className="block py-2 hover:text-purple-600 transition">Buy</Link></li>
            <li><Link to="/rent" className="block py-2 hover:text-purple-600 transition">Rent</Link></li>
            <li><Link to="/sell" className="block py-2 hover:text-purple-600 transition">Sell</Link></li>
            <li><Link to="/agents" className="block py-2 hover:text-purple-600 transition">Agents</Link></li>
            <li><Link to="/blogs" className="block py-2 hover:text-purple-600 transition">Blogs</Link></li>
            <li><Link to="/contact" className="block py-2 hover:text-purple-600 transition">Contact</Link></li>
            <li>
              <Link to="/login" className="block py-2 font-semibold text-purple-600 hover:text-purple-700 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
