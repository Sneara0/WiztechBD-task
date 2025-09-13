import React from "react";

export default function Testimonials() {
  return (
    <section className="bg-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto relative">


        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2 text-pink-500">
            Testimonials
          </h2>
          <p className="text-xl text-gray-300 mb-2">
            Trusted by creators & proven by results
          </p>
          <p className="text-sm text-gray-400">
            See how others have grown – real stories, real success
          </p>
        </div>

        {/* Trusted By Section */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <p className="text-white text-lg md:text-xl font-semibold">
            Trusted by
          </p>
          <span className="text-pink-500 text-2xl md:text-3xl font-bold">
            10,000+
          </span>
        </div>

        {/* Video + Rating Section */}
        <div className="flex flex-col md:flex-row gap-8 items-start mb-12 relative">

          {/* Rating Top Right */}
          <div className="absolute top-0 right-0 flex items-center gap-2 bg-yellow-400 px-4 py-2 rounded-xl shadow-lg">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="text-white text-lg">★</span>
            ))}
            <span className="text-white font-semibold ml-2">5.0</span>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <video
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              controls
              className="rounded-2xl shadow-2xl w-full hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="md:w-1/2 flex flex-col gap-6 justify-center pt-16 md:pt-0">
            <div className="flex items-center gap-4">
              <img 
                src="https://img.freepik.com/free-photo/front-view-business-woman-suit_23-2148603018.jpg?semt=ais_incoming&w=740&q=80" 
                alt="Iva Ryan" 
                className="w-16 h-16 rounded-full object-cover shadow-md"
              />
              <div>
                <h3 className="text-lg font-bold text-pink-400">Iva Ryan</h3>
                <p className="text-sm text-gray-300">Marketing Manager at Adobe</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-6 mb-12 text-center">
          {["Content Creator", "YouTube Creator", "Growth Expert"].map((role) => (
            <div key={role} className="bg-pink-500 hover:bg-pink-600 rounded-full w-44 h-44 flex items-center justify-center shadow-xl p-4 transition duration-300 transform hover:scale-105">
              <p className="font-semibold text-white">{role}</p>
            </div>
          ))}
        </div>


        <div className="bg-gradient-to-b from-pink-500 to-black rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto text-center hover:shadow-3xl transition duration-300">
          <p className="text-white mb-6 text-lg">
            "I recently had the opportunity to use the platform, and I must say, the feature that allows you to set your own commission is a game changer."
          </p>
          <p className="text-5xl font-bold text-white mb-2">$2M</p>
          <p className="text-pink-200 text-base">Earned in helpful commissions</p>
        </div>
      </div>
    </section>
  );
}
