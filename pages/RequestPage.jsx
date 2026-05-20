import { useState } from "react";

function RequestPage() {
  const [formData, setFormData] = useState({
    action: "", // NEW
    name: "",
    product: "",
    bags: "",
    phone: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Request Submitted Successfully!");

    // Reset form
    setFormData({
      action: "", // NEW
      name: "",
      product: "",
      bags: "",
      phone: "",
      location: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-green-700 mb-2">
          Buy or Sell Farm Produce
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Fill the form below to request or offer your preferred farm produce.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Buy or Sell Dropdown */}
          <div>
            <label className="block mb-2 font-medium">
              Choose Action
            </label>

            <select
              name="action"
              value={formData.action}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Select Option</option>
              <option value="Buy">Buy</option>
              <option value="Sell">Sell</option>
            </select>
          </div>

          {/* Full Name */}
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Product Selection */}
          <div>
            <label className="block mb-2 font-medium">
              Select Product
            </label>

            <select
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Choose Product</option>
              <option value="Rice">Rice</option>
              <option value="Beans">Beans</option>
              <option value="Maize">Maize</option>
              <option value="Millet">Millet</option>
              <option value="Soybeans">Soybeans</option>
            </select>
          </div>

          {/* Number of Bags */}
          <div>
            <label className="block mb-2 font-medium">
              Number of Bags
            </label>

            <input
              type="number"
              name="bags"
              value={formData.bags}
              onChange={handleChange}
              placeholder="e.g 10"
              min="1"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="08012345678"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block mb-2 font-medium">
              Delivery Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your location"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold transition"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}

export default RequestPage;