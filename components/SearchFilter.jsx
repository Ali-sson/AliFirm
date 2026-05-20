import { useState } from "react";
import { FaSearch, FaChevronDown } from "react-icons/fa";

function SearchFilter({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
}) {
  const [showDropdown, setShowDropdown] =
    useState(false);

  const categories = [
    "All Categories",
    "Grains",
    "Vegetables",
    "Fruits",
    "Livestock",
    "Dairy Products",
    "Poultry",
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setShowDropdown(false);
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-4 items-center">
      
      {/* Search Box */}
      <div className="relative flex-1 w-full">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          placeholder="Search farm products..."
          className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500"
        />

        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
      </div>

      {/* Dropdown */}
      <div className="relative w-full md:w-64">
        <button
          onClick={() =>
            setShowDropdown(!showDropdown)
          }
          className="w-full flex items-center justify-between bg-green-600 text-white px-5 py-3 rounded-xl"
        >
          {selectedCategory}
          <FaChevronDown />
        </button>

        {showDropdown && (
          <div className="absolute top-full mt-2 w-full bg-white border rounded-xl shadow-lg z-50">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() =>
                  handleCategorySelect(category)
                }
                className="w-full text-left px-4 py-3 hover:bg-green-100"
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchFilter;