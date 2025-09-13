import React from "react";
import heroImage from "../assets/video-call.jpg";
import { FaPlay } from "react-icons/fa";

export default function Rent() {
  return (
    <div className="bg-gradient-to-b from-pink-50 to-white min-h-screen px-4 sm:px-6 lg:px-12 py-12">


      <div className="text-center mb-12">
        <p className="text-sm sm:text-base text-purple-700 font-semibold tracking-wide mb-6">
          Trusted by <span className="font-bold">10,000+ Consultations & Organizations</span>
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {["K-Dent", "PlannIT", "UiA", "Innovation Norge", "AthLevels", "Termocons"].map((logo, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg px-4 sm:px-6 py-2 sm:py-3 text-gray-800 font-bold text-xs sm:text-sm hover:shadow-lg transition"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>


      <div className="text-center mb-8 px-2 sm:px-0">
        <p className="inline-block bg-purple-200 text-purple-700 px-3 py-1 rounded-full text-xs sm:text-sm mb-3">
          DIVERSIFY REVENUE STREAM
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
          Maximise earnings with limitless revenue streams.
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
          Create and sell courses, consulting services, and communities - with Zero marketing cost and a built-in sales network.
        </p>
      </div>

  
      <div className="flex justify-center flex-wrap gap-2 sm:gap-3 mb-12">
        {[
          "Courses",
          "Communities",
          "Coaching & Consulting",
          "Merchandise",
          "Podcasts",
          "Events",
          "Brokerage",
        ].map((tab, i) => (
          <button
            key={i}
            className={`px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm ${
              i === 0
                ? "bg-purple-700 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-purple-100"
            } transition`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Courses section with round hero image */}
      <div className="flex flex-col lg:flex-row items-center justify-center bg-pink-100 text-white rounded-3xl p-4 sm:p-6 md:p-12 gap-6 lg:gap-8 relative">
        
        {/* Left: Text content */}
        <div className="lg:w-1/2 flex flex-col gap-3 sm:gap-4 text-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold mb-1">Courses</h2>
          <p className="text-sm sm:text-base">Turn your knowledge into structured, sellable products.</p>
          <p className="text-sm sm:text-base">
            Build online, drip, academic, or challenge-based courses with built-in tools for gamification, accountability, and engagement.
          </p>
          <p className="text-sm sm:text-base">
            Every course is optimized to deliver value and generate recurring income.
          </p>
          <button className="bg-pink-500 text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-semibold hover:bg-pink-600 transition text-xs sm:text-sm">
            Learn More
          </button>
        </div>

 
        <div className="lg:w-1/2 relative flex justify-center w-full">
        
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white shadow-lg px-3 sm:px-4 py-1 rounded-full text-blue-600 font-semibold text-xs sm:text-sm z-10">
            Subscribe for $5.00/mo
          </div>

      
          <div className="rounded-full bg-pink-500 p-2 sm:p-3 shadow-2xl">
            <img
              src={heroImage}
              alt="Video Call"
              className="rounded-full w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 object-cover"
            />
          </div>

  
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-1 bg-white p-2 sm:p-3 rounded-full shadow-lg cursor-pointer text-xs sm:text-sm">
            <FaPlay className="text-pink-500" />
            <span className="text-gray-800 font-semibold">1 min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
