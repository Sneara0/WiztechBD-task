import React, { useState } from "react";
import { FaBed, FaBath, FaRulerCombined, FaTimes } from "react-icons/fa";

export default function Buy() {
  const [filters, setFilters] = useState({
    budget: [300, 67000],
    suburb: [],
    type: [],
    amenities: [],
  });
  const [sortOrder, setSortOrder] = useState("lowToHigh");
  const [selectedImage, setSelectedImage] = useState(null); // 🟢 modal state

  const suburbs = [
    "Eshelby Drive",
    "Cranbrook",
    "2-6 Eshelby Dr",
    "Cannonvale",
    "59/3 Eshelby Drive Cannonvale",
  ];

  const types = ["House", "Land", "Apartment", "Townhouse", "Villa", "Acreage"];
  const amenitiesList = ["Pet-friendly", "Parking", "Private Pool"];

  const properties = [
    {
      id: 1,
      name: "Maple Grove Garden House",
      location: "New York, USA",
      type: "House",
      amenities: ["Pet-friendly", "Parking"],
      price: 28000,
      beds: 4,
      baths: 4,
      size: "2500 sqft",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Sunset Towers Eklosbet",
      location: "New York, USA",
      type: "Apartment",
      amenities: ["Private Pool"],
      price: 34000,
      beds: 7,
      baths: 4,
      size: "6500 sqft",
      image: "https://images.squarespace-cdn.com/content/v1/59026304197aea3c312133a4/1683171437549-V9D7VX9YZB1SB0MY0NXZ/sunset-tower-superior-queen-room.jpg",
    },
    {
      id: 3,
      name: "Cannonvale Beach House",
      location: "Cannonvale, Australia",
      type: "Villa",
      amenities: ["Pet-friendly", "Private Pool"],
      price: 50000,
      beds: 5,
      baths: 3,
      size: "3000 sqft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "Luxury Villa Cranbrook",
      location: "Cranbrook, UK",
      type: "Villa",
      amenities: ["Parking", "Private Pool"],
      price: 67000,
      beds: 6,
      baths: 5,
      size: "7000 sqft",
      image: "https://media.istockphoto.com/id/1327481911/photo/modern-luxurious-walk-in-closet-interior.jpg?s=612x612&w=0&k=20&c=AsLLoUINnlSmolau83KJlVF-AiInv2LmE00GwVlrEhc=",
    },
  ];

  const toggleFilter = (filterType, value) => {
    setFilters((prev) => {
      const arr = prev[filterType];
      if (arr.includes(value)) {
        return { ...prev, [filterType]: arr.filter((item) => item !== value) };
      } else {
        return { ...prev, [filterType]: [...arr, value] };
      }
    });
  };

  const filteredProperties = properties
    .filter((p) => p.price >= filters.budget[0] && p.price <= filters.budget[1])
    .filter((p) => (filters.suburb.length ? filters.suburb.includes(p.location.split(",")[0]) : true))
    .filter((p) => (filters.type.length ? filters.type.includes(p.type) : true))
    .filter((p) => (filters.amenities.length ? filters.amenities.some((a) => p.amenities.includes(a)) : true));

  const sortedProperties =
    sortOrder === "lowToHigh"
      ? filteredProperties.sort((a, b) => a.price - b.price)
      : filteredProperties.sort((a, b) => b.price - a.price);

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-gray-50 dark:bg-gray-900 relative">
      {/* Left Sidebar */}
      <div className="w-full md:w-1/4 p-6 bg-white dark:bg-gray-800 shadow-lg">
        {/* All left sidebar content remains unchanged */}
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Property Preference</h2>
        <button
          className="text-sm text-purple-600 mb-4"
          onClick={() =>
            setFilters({ budget: [300, 67000], suburb: [], type: [], amenities: [] })
          }
        >
          Reset Filter
        </button>

        <div className="mb-6">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Rent Budget</h3>
          <div className="flex items-center gap-2 mt-2">
            <button
              className="px-2 py-1 bg-purple-200 rounded hover:bg-purple-300 transition"
              onClick={() =>
                setFilters((prev) => ({ ...prev, budget: [Math.max(300, prev.budget[0] - 500), prev.budget[1]] }))
              }
            >-</button>
            <span className="text-sm text-gray-500">${filters.budget[0]} - ${filters.budget[1]}</span>
            <button
              className="px-2 py-1 bg-purple-200 rounded hover:bg-purple-300 transition"
              onClick={() =>
                setFilters((prev) => ({ ...prev, budget: [prev.budget[0], Math.min(67000, prev.budget[1] + 500)] }))
              }
            >+</button>
          </div>
          <div className="h-2 bg-purple-200 rounded mt-2 relative">
            <div
              className="absolute h-2 bg-purple-600 rounded transition-all"
              style={{
                left: `${((filters.budget[0] - 300) / (67000 - 300)) * 100}%`,
                width: `${((filters.budget[1] - filters.budget[0]) / (67000 - 300)) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Suburb</h3>
          <div className="mt-2 flex flex-col gap-1">
            {suburbs.map((s) => (
              <label key={s} className="flex items-center gap-2">
                <input type="checkbox" checked={filters.suburb.includes(s)} onChange={() => toggleFilter("suburb", s)} />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Property Type</h3>
          <div className="mt-2 flex flex-col gap-1">
            {types.map((t) => (
              <label key={t} className="flex items-center gap-2">
                <input type="checkbox" checked={filters.type.includes(t)} onChange={() => toggleFilter("type", t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Amenities</h3>
          <div className="mt-2 flex flex-col gap-1">
            {amenitiesList.map((a) => (
              <label key={a} className="flex items-center gap-2">
                <input type="checkbox" checked={filters.amenities.includes(a)} onChange={() => toggleFilter("amenities", a)} />
                <span>{a}</span>
              </label>
            ))}
          </div>
          <button className="text-sm text-purple-600 mt-2">See More</button>
        </div>
      </div>

   
      <div className="w-full md:w-3/4 p-6">
        <div className="mb-4 flex justify-end">
          <select className="border p-2 rounded" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-xl transform hover:scale-105 transition-all overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(property.image)}
            >
              <img src={property.image} alt={property.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex gap-3 text-gray-500 text-sm mb-2">
                  <span className="flex items-center gap-1"><FaBed /> {property.beds}</span>
                  <span className="flex items-center gap-1"><FaBath /> {property.baths}</span>
                  <span className="flex items-center gap-1"><FaRulerCombined /> {property.size}</span>
                </div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{property.name}</h2>
                <p className="text-gray-500">{property.location}</p>
                <p className="text-purple-600 font-bold">${property.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative">
            <button className="absolute top-2 right-2 text-white text-2xl" onClick={() => setSelectedImage(null)}>
              <FaTimes />
            </button>
            <img
              src={selectedImage}
              alt="Property"
              className="max-h-[80vh] w-auto rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
}
