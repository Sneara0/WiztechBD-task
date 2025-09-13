import React from "react";
import { FaCreditCard, FaChartLine, FaEnvelope, FaFileAlt, FaAddressBook, FaUsers, FaServer } from "react-icons/fa";

export default function Agents() {
  const features = [
    {
      icon: <FaCreditCard size={36} />,
      title: "Payments",
      desc: "Responsibly sourced woods and eco-friendly fabrics for a better tomorrow.",
      link: "Learn More"
    },
    {
      icon: <FaChartLine size={36} />,
      title: "Analytics",
      desc: "Understand your growth with smart, built-in analytics.",
      link: "Earn More"
    },
    {
      icon: <FaEnvelope size={36} />,
      title: "Newsletter",
      desc: "Build your audience with engaging, branded newsletters.",
      link: "Learn More"
    },
    {
      icon: <FaFileAlt size={36} />,
      title: "Pages",
      desc: "Showcase your expertise with a friendly profile that sells for you.",
      link: "Learn More"
    },
    {
      icon: <FaAddressBook size={36} />,
      title: "Contacts",
      desc: "Organize your contacts and turn them into your most valuable asset.",
      link: "Learn More"
    },
    {
      icon: <FaUsers size={36} />,
      title: "Co-Sell Network",
      desc: "Collaborate with others to sell more without extra effort.",
      link: "Learn More"
    },
    {
      icon: <FaServer size={36} />,
      title: "Enterprise Plan",
      desc: "Full white-platform hosted on a dedicated, auto-scaling server. Includes branding freedom, private content protection, and 24/7 service.",
      link: "Learn More",
      special: true
    }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 relative">
          <div className="inline-block bg-gradient-to-r from-pink-500 to-green-700 text-white px-8 py-4 rounded-full shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold">Essentials Tools</h2>
          </div>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            Zero distractions
          </p>
          <p className="mt-4 text-gray-400 max-w-3xl mx-auto">
            Create diverse products on the platform and leverage our powerful tools to drive sales with and beyond GrowthHubs.
          </p>
        </div>

        {/* Feature Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-transform duration-300 transform hover:-translate-y-2 relative
                ${feature.special 
                  ? "bg-gradient-to-r from-green-800 via-green-700 to-pink-500 text-white" 
                  : "bg-white dark:bg-gray-800 text-gray-800 dark:text-white"}`}
            >
              {/* Icon Top Right */}
              <div className={`absolute top-6 right-6 ${feature.special ? "text-white" : "text-pink-500"}`}>
                {feature.icon}
              </div>

              <h3 className={`text-xl md:text-2xl font-bold mb-3 ${feature.special ? "text-white" : "text-gray-800 dark:text-white"}`}>
                {feature.title}
              </h3>
              <p className={`${feature.special ? "text-gray-200" : "text-gray-600 dark:text-gray-300"} mb-4`}>
                {feature.desc}
              </p>
              <span className={`${feature.special ? "text-pink-200" : "text-pink-500"} font-semibold hover:underline cursor-pointer`}>
                {feature.link}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
