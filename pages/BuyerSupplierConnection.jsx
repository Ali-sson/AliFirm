import React from "react";
import {
  FaCheckCircle,
  FaArrowRight,
  FaUsers,
  FaHandshake,
  FaStore,
  FaSeedling,
} from "react-icons/fa";
import Footer from "../components/Footer";

const features = [
  "Direct access to verified suppliers",
  "Trusted buyer-farmer connections",
  "Stronger agricultural networking",
  "Reduced sourcing challenges",
  "Transparent business opportunities",
  "Reliable supply chain partnerships",
];

const steps = [
  {
    number: "01",
    title: "Submit Your Needs",
    description:
      "Tell us whether you are looking for buyers, suppliers, distributors, or farming partners.",
  },
  {
    number: "02",
    title: "Partner Matching",
    description:
      "We connect you with verified and trusted agricultural stakeholders.",
  },
  {
    number: "03",
    title: "Engage & Negotiate",
    description:
      "Discuss pricing, supply terms, and partnership opportunities securely.",
  },
  {
    number: "04",
    title: "Build Strong Partnerships",
    description:
      "Establish long-term agricultural business relationships with confidence.",
  },
];

const BuyerSupplierConnection = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Buyer & Supplier Connection
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            We bridge the gap between buyers, suppliers, distributors, and
            farmers through trusted networking opportunities that promote
            reliable agricultural partnerships.
          </p>

          {/* <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition">
            Get Started
          </button> */}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1974&auto=format&fit=crop"
            alt="Buyer Supplier Connection"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />

          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Connecting Agricultural Stakeholders
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm connects buyers, suppliers, distributors, and farmers to
              create reliable agricultural business opportunities and strengthen
              supply chain relationships.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              Through trusted networking and verified connections, we help
              stakeholders find dependable partners for sourcing, distribution,
              and agricultural business growth.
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
              Why Use Our Connection Service
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-[#f8faf7] p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition"
              >
                <FaCheckCircle className="text-green-700 text-3xl mb-4" />

                <h3 className="text-xl font-semibold mb-3">
                  {item}
                </h3>

                <p className="text-gray-600">
                  Helping agricultural businesses build trusted and profitable
                  partnerships.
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
              How It Works
            </h2>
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

                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Why Choose Us
            </p>

            <h2 className="text-4xl font-bold mb-8">
              Trusted Agricultural Networking
            </h2>

            <div className="space-y-5">
              {[
                "Verified buyers and suppliers",
                "Stronger supply chain relationships",
                "Transparent partnership opportunities",
                "Reliable stakeholder connections",
                "Agricultural business growth support",
                "Reduced sourcing risks",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <FaCheckCircle className="text-green-700 text-xl" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1974&auto=format&fit=crop"
            alt="Agricultural Partnership"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Looking for Trusted Agricultural Partners?
          </h2>

          <p className="text-green-50 text-lg mb-10">
            Let Alifirm connect you with reliable buyers, suppliers,
            distributors, and farmers today.
          </p>

          <button className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition inline-flex items-center gap-2">
            Get Started <FaArrowRight />
          </button>
        </div>
      </section>

      <Footer/>
    </main>
  );
};

export default BuyerSupplierConnection;