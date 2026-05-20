import {
  FaSeedling,
  FaCarrot,
  FaAppleAlt,
  FaEgg,
  FaLeaf,
  FaDrumstickBite,
} from "react-icons/fa";

function Categories() {
  const categories = [
    {
      icon: <FaSeedling />,
      title: "Grains",
      description:
        "Rice, maize, beans, millet and other quality grains sourced directly from farmers.",
    },
    {
      icon: <FaCarrot />,
      title: "Vegetables",
      description:
        "Fresh tomatoes, pepper, onions and healthy vegetables for households and businesses.",
    },
    {
      icon: <FaAppleAlt />,
      title: "Fruits",
      description:
        "Fresh seasonal fruits sourced from trusted agricultural suppliers.",
    },
    {
      icon: <FaEgg />,
      title: "Poultry Products",
      description:
        "Eggs, chicken, turkey and quality poultry products at competitive prices.",
    },
    {
      icon: <FaDrumstickBite />,
      title: "Livestock Feed",
      description:
        "Premium livestock and poultry feed for healthy farm production.",
    },
    {
      icon: <FaLeaf />,
      title: "Farm Inputs",
      description:
        "Fertilizers, seedlings, and farming essentials for better productivity.",
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Explore Product Categories
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Discover a wide range of quality agricultural products sourced directly
          from trusted farmers and suppliers.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:scale-105 transition duration-300"
          >
            <div className="text-5xl text-green-600 mb-5">
              {item.icon}
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600 leading-7 mb-5">
              {item.description}
            </p>

            <button className="text-green-600 font-semibold hover:text-green-700 transition">
              Explore →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;