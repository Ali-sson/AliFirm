import React from "react";
import {
  FaSeedling,
  FaTractor,
  FaHandshake,
  FaChartLine,
  FaUsers,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Verified Network",
    description:
      "Connect with trusted farmers, suppliers, and buyers across the agricultural value chain.",
  },
  {
    icon: <FaChartLine />,
    title: "Market Insights",
    description:
      "Access reliable agricultural market information and pricing updates.",
  },
  {
    icon: <FaTractor />,
    title: "Farmer-Centered Solutions",
    description:
      "We provide practical digital solutions designed specifically for farmers.",
  },
  {
    icon: <FaSeedling />,
    title: "Technology Driven",
    description:
      "Our platform uses modern technology to simplify agricultural business operations.",
  },
  {
    icon: <FaHandshake />,
    title: "Trusted Partnerships",
    description:
      "We build strong relationships that create sustainable agricultural opportunities.",
  },
  {
    icon: <FaUsers />,
    title: "Dedicated Support",
    description:
      "Our team is always ready to assist users with guidance and support.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#f8faf7] py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold uppercase tracking-wider mb-3">
            Why Choose Us
          </p>

          <h2 className="text-3xl font-bold mb-2">
            Why Choose Alifirm
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Empowering agriculture through technology, trust, and smart market
            connections.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl text-green-700 mb-6">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-[16px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;