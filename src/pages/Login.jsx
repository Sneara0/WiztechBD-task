// src/pages/Login.jsx
import React from "react";
import { Link } from "react-router-dom";
import BuildingImg from "../assets/building.png";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function Login() {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)]">
      
      {/* Left: Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
        
        {/* Background Shapes */}
        <div className="absolute -top-16 -left-16 w-60 h-60 bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 rounded-full opacity-50 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-l from-blue-400 via-purple-500 to-pink-500 rounded-full opacity-40 blur-3xl animate-pulse"></div>

        {/* Form Container */}
        <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg relative z-10">
          
          {/* Logo */}
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
            WiztecBD
          </h1>

          {/* Welcome Text */}
          <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-white">Welcome Back</h2>
          <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">
            Let’s login to grab amazing deals
          </p>

          {/* Continue with Google / Apple */}
          <div className="flex flex-col gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <FcGoogle size={20} /> Continue with Google
            </button>
            <button className="flex items-center justify-center gap-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <FaApple size={20} /> Continue with Apple
            </button>
          </div>

          {/* Or separator */}
          <div className="flex items-center my-4">
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
            <span className="mx-2 text-gray-400 dark:text-gray-400 text-sm">or</span>
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          </div>

 
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
            />

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-purple-600 hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition">
              Login
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-sm text-gray-500 dark:text-gray-300 mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="text-purple-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>


      <div className="w-full md:w-1/2 relative hidden md:flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-gray-200">

        <div className="absolute w-3/4 h-3/4 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
          <img
            src={BuildingImg}
            alt="Building"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
