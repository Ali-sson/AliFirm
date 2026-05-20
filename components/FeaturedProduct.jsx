import {
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";





const products = [
  {
    name: "Yellow Maize",
    category: "Grains",
    location: "Katsina State",
    price: "₦35,000 - ₦37,000 / bag",
    image:
    //   "https://images.unsplash.com/photo-1601593768796-1a7f3b7d2f3a",
      "https://unsplash.com/photos/brown-nuts-on-brown-wooden-table-dPJBDzb-NXw",
    verified: true,
  },
  {
    name: "Soya Beans",
    category: "Grains",
    location: "Kaduna State",
    price: "₦67,000 - ₦72,000 / basket",
    image:
      "https://unsplash.com/photos/a-bunch-of-small-white-balls-of-food-AlqMN9ub3Aw",
    verified: true,
  },
  {
    name: "White Beans",
    category: "Grains",
    location: "Kaduna State",
    price: "₦88,000 - ₦94,000 / bag",
    image:
      "https://unsplash.com/photos/a-close-up-of-a-bunch-of-black-and-white-beans-3UkJoXDv4O4",
    verified: true,
  },
  {
    name: "Millet",
    category: "Grains",
    location: "Oyo State",
    price: "₦46,000 - ₦50,000 / bag",
    image:
      "https://unsplash.com/photos/a-close-up-of-a-bunch-of-berries-mzRtAP4eqUw",
    verified: true,
  },
    {
    name: "Rice (Paddy)",
    category: "Grains",
    location: "Oyo State",
    price: "₦95,000 - ₦100,000 / bag",
    image:
      "https://unsplash.com/photos/a-pile-of-white-rice-sitting-on-top-of-a-table-M5hX7319EBA",
    verified: true,
  },
    {
    name: "Groundnut",
    category: "Grains",
    location: "Kaduna State",
    price: "₦185,000 / bag",
    image:
      "https://unsplash.com/photos/a-pile-of-peanuts-sitting-on-top-of-a-table-fgfKu2RpMuc",
    verified: true,
  },
    {
    name: "Tuwo Rice",
    category: "Grains",
    location: "Kaduna State",
    price: "₦105,000 - ₦108,000 / bag",
    image:
      "https://unsplash.com/photos/a-pile-of-rice-sitting-on-top-of-a-wooden-cutting-board-Y0SeiGEl2L4",
    verified: true,
  },
];

function FeaturedProducts() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-white">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Featured Farm Products
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Explore fresh agricultural products directly from verified farmers
          across Nigeria.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="h-48 w-full object-cover"
            />

            {/* Content */}
            <div className="p-5">
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                {item.category}
              </span>

              <h3 className="text-xl font-semibold mt-3">
                {item.name}
              </h3>

              <p className="text-gray-600 flex items-center gap-2 mt-2 text-sm">
                <FaMapMarkerAlt />
                {item.location}
              </p>

              <p className="text-gray-900 font-bold mt-2">
                {item.price}
              </p>

              {/* Verified */}
              {item.verified && (
                <p className="text-green-600 flex items-center gap-2 text-sm mt-2">
                  <FaCheckCircle />
                  Verified Farmer
                </p>
              )}

              {/* Button */}
              <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                Request Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;