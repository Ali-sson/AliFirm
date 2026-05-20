import React from "react";
import {
  FaCheckCircle,
  FaArrowRight,
  FaLaptopCode,
  FaChartLine,
  FaMobileAlt,
  FaGlobe,
} from "react-icons/fa";
import Footer from "../components/Footer";

const features = [
  "Technology-driven farming solutions",
  "Improved market access opportunities",
  "Smart agricultural management tools",
  "Data-driven farm decision support",
  "Enhanced operational efficiency",
  "Digital connectivity for farmers",
];

const steps = [
  {
    number: "01",
    title: "Identify Your Needs",
    description:
      "Tell us your agricultural challenges and the type of digital support required.",
  },
  {
    number: "02",
    title: "Solution Recommendation",
    description:
      "We recommend the best digital agricultural tools and solutions for your operations.",
  },
  {
    number: "03",
    title: "Implementation Support",
    description:
      "We help integrate digital tools into your farming or agribusiness workflow.",
  },
  {
    number: "04",
    title: "Grow with Technology",
    description:
      "Leverage technology to improve productivity, efficiency, and market access.",
  },
];

const DigitalAgriculturalSolutions = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Digital Agricultural Solutions
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            Technology-driven tools and digital solutions designed to modernize
            agricultural operations, improve efficiency, and expand market
            access opportunities.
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
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1974&auto=format&fit=crop"
            alt="Digital Agricultural Solutions"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />

          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Modernizing Agriculture Through Technology
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm provides digital agricultural solutions to help farmers,
              agribusinesses, and stakeholders modernize operations through
              innovative technology and smart tools.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              From digital farm management to market access solutions, we help
              agricultural businesses adopt technology for increased
              productivity and sustainable growth.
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
              Why Use Our Digital Solutions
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
                  Helping agricultural businesses adopt smarter and more
                  efficient digital practices.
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
              Smart Agricultural Innovation
            </h2>

            <div className="space-y-5">
              {[
                "Technology-driven agricultural support",
                "Modern farm management solutions",
                "Improved market access",
                "Smart operational efficiency",
                "Reliable digital tools",
                "Agriculture-focused innovation",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <FaCheckCircle className="text-green-700 text-xl" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1974&auto=format&fit=crop"
            alt="Digital Farming"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Modernize Your Agricultural Operations?
          </h2>

          <p className="text-green-50 text-lg mb-10">
            Let Alifirm help you leverage digital tools and innovative
            solutions to improve productivity and market access.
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

export default DigitalAgriculturalSolutions;