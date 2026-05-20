import React from "react";
import {
  FaTruck,
  FaCheckCircle,
  FaWarehouse,
  FaShippingFast,
  FaBoxes,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";
import Footer from "../components/Footer";

const features = [
  "Reliable transportation network",
  "Safe handling of agricultural produce",
  "Timely and efficient delivery",
  "Reduced post-harvest losses",
  "Trusted logistics coordination",
  "Affordable logistics support",
];

const steps = [
  {
    number: "01",
    title: "Request Logistics Support",
    description:
      "Tell us what products need transportation and delivery requirements.",
  },
  {
    number: "02",
    title: "Assessment & Planning",
    description:
      "We assess your logistics needs and plan the best transportation solution.",
  },
  {
    number: "03",
    title: "Transport Coordination",
    description:
      "We connect you with trusted logistics partners for smooth movement.",
  },
  {
    number: "04",
    title: "Successful Delivery",
    description:
      "Your agricultural products are delivered safely and on time.",
  },
];

const LogisticsSupport = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Logistics Support
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            We provide reliable agricultural logistics support to help farmers,
            agribusinesses, and organizations transport agricultural produce
            safely, efficiently, and on time.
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
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1974&auto=format&fit=crop"
            alt="Logistics Support"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />

          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Efficient Agricultural Logistics Solutions
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm helps farmers, suppliers, and agribusinesses move
              agricultural products smoothly through trusted logistics
              solutions. We simplify transportation and coordination to reduce
              delays and product loss.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              Whether moving farm produce, agricultural supplies, or bulk
              commodities, we ensure reliable support every step of the way.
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
              Why Use Our Logistics Support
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
                  Ensuring safe, efficient, and dependable agricultural
                  transportation support.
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
              Trusted Logistics for Agriculture
            </h2>

            <div className="space-y-5">
              {[
                "Verified logistics partners",
                "Safe produce handling",
                "Fast delivery coordination",
                "Affordable support",
                "Agriculture-focused logistics",
                "Reduced product spoilage",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <FaCheckCircle className="text-green-700 text-xl" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1974&auto=format&fit=crop"
            alt="Agricultural Logistics"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Need Reliable Logistics Support?
          </h2>

          <p className="text-green-50 text-lg mb-10">
            Let Alifirm help you move agricultural products safely and
            efficiently through trusted logistics solutions.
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

export default LogisticsSupport;