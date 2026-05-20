import React from "react";
import Footer from "../components/Footer";
import {
  FaSeedling,
  FaCheckCircle,
  FaUsers,
  FaSearch,
  FaTruck,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  "Direct access to verified farmers",
  "High-quality produce sourcing",
  "Transparent pricing system",
  "Reduced middlemen costs",
  "Reliable supply chain connections",
  "Fast sourcing process",
];

const steps = [
  {
    number: "01",
    title: "Request Produce",
    description:
      "Tell us what agricultural produce you need and your required quantity.",
  },
  {
    number: "02",
    title: "We Match Suppliers",
    description:
      "We connect you with verified farmers and trusted suppliers.",
  },
  {
    number: "03",
    title: "Confirm Quality & Price",
    description:
      "Review product quality, pricing, and agree on terms securely.",
  },
  {
    number: "04",
    title: "Delivery Arrangement",
    description:
      "We coordinate logistics to ensure smooth and timely delivery.",
  },
];

const ProduceSourcing = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Produce Sourcing
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            We help businesses and individuals source high-quality agricultural
            produce directly from verified farmers and trusted suppliers,
            ensuring reliability and affordability.
          </p>

          <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img
            src="https://images.unsplash.com/photo-1592982537447-6f2a6c0b9c7a?q=80&w=1974&auto=format&fit=crop"
            alt="Produce Sourcing"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />

          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Reliable Agricultural Produce Sourcing
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm simplifies the process of sourcing agricultural products
              by connecting buyers directly with verified farmers and suppliers.
              This reduces risk, improves quality assurance, and ensures fair
              pricing across the supply chain.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              Whether you are a business, retailer, or individual buyer, we
              ensure you get access to fresh and reliable agricultural produce
              with ease.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Key Benefits
            </p>

            <h2 className="text-4xl font-bold">
              Why Use Our Produce Sourcing Service
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-[#f8faf7] p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition"
              >
                <FaCheckCircle className="text-green-700 text-3xl mb-4" />

                <h3 className="text-xl font-semibold mb-3">{item}</h3>

                <p className="text-gray-600">
                  Ensuring efficiency, transparency, and quality in every
                  sourcing request.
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

            <h2 className="text-4xl font-bold">How It Works</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-sm border hover:shadow-xl transition"
              >
                <span className="text-5xl font-bold text-green-100 block mb-6">
                  {step.number}
                </span>

                <h3 className="text-2xl font-semibold mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Need Reliable Produce Sourcing?
          </h2>

          <p className="text-green-50 text-lg mb-10">
            Let Alifirm connect you to trusted farmers and suppliers today.
          </p>

          <button className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition inline-flex items-center gap-2">
            Get Started <FaArrowRight />
          </button>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default ProduceSourcing;