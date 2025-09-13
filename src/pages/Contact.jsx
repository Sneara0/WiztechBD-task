import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="bg-gradient-to-b from-pink-50 to-white dark:from-gray-900 dark:to-gray-800 py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Left: Contact Form */}
        <div className="bg-gradient-to-r from-pink-100 to-pink-200 dark:from-gray-800 dark:to-gray-900 shadow-2xl rounded-3xl p-10 transition hover:shadow-3xl duration-500">
          <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-4">Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 text-sm sm:text-base">
            Have questions? Reach out to WiztecBD, and we’ll get back to you as soon as possible.
          </p>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 dark:bg-gray-800 dark:text-white transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 dark:bg-gray-800 dark:text-white transition"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 dark:bg-gray-800 dark:text-white transition"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 dark:bg-gray-800 dark:text-white transition"
            ></textarea>
            <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-xl font-semibold transition duration-300 transform hover:scale-105">
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="flex flex-col justify-center gap-6">
          {[{
            icon: <FaMapMarkerAlt className="text-pink-500 mt-1 transition-transform duration-300 group-hover:scale-110" size={24} />,
            title: "Address",
            text: "123 Wiztec Street, Dhaka, Bangladesh"
          },{
            icon: <FaPhoneAlt className="text-pink-500 mt-1 transition-transform duration-300 group-hover:scale-110" size={24} />,
            title: "Phone",
            text: "+880 123 456 789"
          },{
            icon: <FaEnvelope className="text-pink-500 mt-1 transition-transform duration-300 group-hover:scale-110" size={24} />,
            title: "Email",
            text: "support@wiztecbd.com"
          }].map((info, i) => (
            <div key={i} className="flex items-start gap-4 bg-white dark:bg-gray-900 rounded-2xl p-4 shadow hover:shadow-lg transition group">
              {info.icon}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white">{info.title}</h3>
                <p className="text-gray-500 dark:text-gray-300 text-sm">{info.text}</p>
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-6">
            {[{
              icon: <FaLinkedin size={24} />,
              link: "#"
            },{
              icon: <FaTwitter size={24} />,
              link: "#"
            },{
              icon: <FaFacebook size={24} />,
              link: "#"
            }].map((social, i) => (
              <a key={i} href={social.link} className="text-pink-500 hover:text-pink-600 transition transform hover:scale-125">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
