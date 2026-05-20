import React from "react";
import {
  FaStore,
  FaCheckCircle,
  FaUsers,
  FaHandshake,
  FaTruck,
  FaArrowRight,
} from "react-icons/fa";
import Footer from "../components/Footer";

const features = [
  "Verified farmers and suppliers",
  "Easy buyer and seller connection",
  "Secure communication channels",
  "Reliable produce sourcing",
  "Fast logistics coordination",
  "Real-time market opportunities",
];

const steps = [
  {
    number: "01",
    title: "Register",
    description:
      "Create an account and join the Alifirm agricultural marketplace.",
      
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Find trusted buyers, suppliers, and agricultural partners easily.",
  },
  {
    number: "03",
    title: "Negotiate",
    description:
      "Discuss pricing, product availability, and business agreements securely.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Coordinate logistics and ensure smooth product delivery processes.",
  },
];

const AgricultureMarketplace = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 max-w-4xl">
            Agricultural Marketplace
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed mb-8">
            Connecting farmers, buyers, and suppliers through a trusted digital
            agricultural marketplace designed to simplify trading and create
            sustainable business opportunities.
          </p>

          {/* <button className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition duration-300">
            Get Started
          </button> */}
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1974&auto=format&fit=crop"
              alt="Agricultural Marketplace"
              className="rounded-3xl shadow-2xl object-cover w-full h-[500px]"
            />
          </div>

          {/* Text */}
          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              A Smarter Way To Trade Agricultural Products
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm provides a modern agricultural marketplace where farmers,
              suppliers, distributors, and buyers can connect seamlessly. Our
              platform helps agricultural businesses gain access to trusted
              markets, reliable sourcing opportunities, and efficient business
              networking.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              We focus on transparency, accessibility, and technology-driven
              solutions that improve agricultural trade and reduce traditional
              market limitations.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Key Features
            </p>

            <h2 className="text-4xl font-bold">
              What You Gain With Alifirm
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#f8faf7] p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 text-2xl mb-5">
                  <FaCheckCircle />
                </div>

                <h3 className="text-xl font-semibold mb-3">{feature}</h3>

                <p className="text-gray-600 leading-relaxed">
                  Helping agricultural businesses operate with confidence,
                  efficiency, and trusted partnerships.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Process
            </p>

            <h2 className="text-4xl font-bold">
              How The Marketplace Works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition duration-300"
              >
                <span className="text-5xl font-bold text-green-100 block mb-6">
                  {step.number}
                </span>

                <h3 className="text-2xl font-semibold mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Benefits
            </p>

            <h2 className="text-4xl font-bold leading-tight mb-6">
              Why Businesses Trust Our Marketplace
            </h2>

            <div className="space-y-5">
              {[
                "Increased market access for farmers",
                "Reliable produce sourcing for buyers",
                "Reduced communication barriers",
                "Better visibility for agricultural businesses",
                "Improved efficiency through digital solutions",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="text-green-700 text-xl mt-1">
                    <FaCheckCircle />
                  </div>

                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-green-50 p-8 rounded-3xl text-center">
              <FaUsers className="text-5xl text-green-700 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-gray-600">Farmers Connected</p>
            </div>

            <div className="bg-green-50 p-8 rounded-3xl text-center">
              <FaHandshake className="text-5xl text-green-700 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">100+</h3>
              <p className="text-gray-600">Trusted Suppliers</p>
            </div>

            <div className="bg-green-50 p-8 rounded-3xl text-center">
              <FaTruck className="text-5xl text-green-700 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">24/7</h3>
              <p className="text-gray-600">Logistics Support</p>
            </div>

            <div className="bg-green-50 p-8 rounded-3xl text-center">
              <FaStore className="text-5xl text-green-700 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">Nationwide</h3>
              <p className="text-gray-600">Marketplace Access</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ready To Grow Your Agricultural Business?
          </h2>

          <p className="text-lg text-green-50 leading-relaxed mb-10 max-w-3xl mx-auto">
            Join Alifirm today and connect with trusted farmers, buyers,
            suppliers, and agricultural opportunities across the value chain.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition duration-300">
              Get Started
            </button>

            <button className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-700 transition duration-300 inline-flex items-center justify-center gap-2">
              Contact Us
              <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      <Footer/>
    </main>
  );
};

export default AgricultureMarketplace;