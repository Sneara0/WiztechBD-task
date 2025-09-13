import React from "react";

export default function LandingSection() {
  return (
    <section className="relative bg-gradient-to-r from-pink-600 via-black to-pink-800 text-white py-20 px-6">
     
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Build for You
        </h1>
        <p className="text-lg md:text-xl font-medium text-pink-200 max-w-2xl mx-auto">
          Built for creators. Powered for profit.
        </p>
      </div>


      <div className="max-w-3xl mx-auto text-center mb-20">
        <p className="mb-6 text-base md:text-lg text-gray-200 leading-relaxed">
          Create and sell courses, consulting services, and communities — with
          zero marketing cost and a built-in sales network.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email here"
            className="p-3 rounded-lg flex-1 text-black text-sm md:text-base shadow-md"
          />
          <button className="bg-pink-500 hover:bg-pink-400 text-white font-semibold px-6 py-3 rounded-lg transition text-sm md:text-base shadow-md">
            Start for free
          </button>
        </div>
        <p className="text-xs md:text-sm text-gray-300 mt-3">
          By proceeding, you agree to our{" "}
          <span className="underline cursor-pointer">Terms & Privacy Notice</span>.
        </p>
      </div>

      {/* Stats / Features */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Box */}
        <div className="relative bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 shadow-lg">
          <h3 className="font-bold text-lg md:text-xl mb-3">Sell from day one</h3>
          <p className="text-sm md:text-base text-gray-200">
            Even with zero audience
          </p>
          {/* Calculator Button fixed bottom-right inside card */}
          <button className="absolute bottom-4 right-4 bg-pink-500 hover:bg-pink-400 text-white font-semibold px-4 py-2 rounded-lg text-sm md:text-base shadow-md">
            Open Calculator
          </button>
        </div>

        {/* Middle Box */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 shadow-lg">
          <h3 className="font-bold text-lg md:text-xl mb-4">Network Stats</h3>
          <p className="text-sm md:text-base">
            Co-sellers in network:{" "}
            <span className="font-semibold text-pink-400">15,000+</span>
          </p>
          <p className="text-sm md:text-base">
            Expected buyers/month:{" "}
            <span className="font-semibold text-pink-400">86</span>
          </p>
          <p className="text-sm md:text-base text-gray-200 mt-2">
            With zero personal audience
          </p>
        </div>

        {/* Right Box */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 shadow-lg">
          <h3 className="font-bold text-lg md:text-xl mb-4">Estimated Revenue</h3>
          <p className="text-sm md:text-base">
            Est. MRR: <span className="font-semibold text-pink-400">$9/mo</span>
          </p>
          <p className="text-sm md:text-base">
            From membership sales:{" "}
            <span className="font-semibold text-pink-400">$774</span>
          </p>
          <p className="text-sm md:text-base">
            From co-selling:{" "}
            <span className="font-semibold text-pink-400">$300</span>
          </p>
        </div>
      </div>
    </section>
  );
}
