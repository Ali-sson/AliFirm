import { useState } from "react";
import SearchFilter from "../components/SearchFilter";
import marketHero from "../assets/rice.jpg";
import Beans from "../assets/beans.png";
import SoyaBeans from "../assets/SoyaBeans.jpg";

function Marketplace() {
  const products = [
    {
      id: 1,
      name: "Rice",
      category: "Grains",
      price: "₦25,000",
      img: marketHero,
    },
    {
      id: 2,
      name: "Tomatoes",
      category: "Vegetables",
      price: "₦8,000",
      img: marketHero,
    },
    {
      id: 3,
      name: "Chicken",
      category: "Poultry",
      price: "₦15,000",
      img: marketHero,
    },
    {
      id: 4,
      name: "Beans",
      category: "Grains",
      price: "₦20,000",
      img: Beans,
    },
    {
      id: 5,
      name: "Soya Beans",
      category: "Grains",
      price: "₦20,000",
      img: SoyaBeans,
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  // Filter Products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Categories" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="px-6 py-10">

      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Products */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl p-5 shadow"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">
              {product.name}
            </h2>

            <p className="text-gray-600">
              {product.category}
            </p>

            <p className="text-green-600 font-bold">
              {product.price}
            </p>
             {/* Button */}
              <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                Request Product
              </button>
          </div>
        ))}

        
      </div>
    </section>
  );
}

export default Marketplace;