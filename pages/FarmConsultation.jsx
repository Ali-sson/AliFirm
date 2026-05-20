import React from "react";
import {
  FaCheckCircle,
  FaArrowRight,
  FaSeedling,
  FaUserTie,
  FaChartLine,
  FaLeaf,
} from "react-icons/fa";
import Footer from "../components/Footer";

const features = [
  "Expert agricultural guidance",
  "Improved farm productivity",
  "Professional farm management support",
  "Crop and livestock best practices",
  "Sustainable farming solutions",
  "Personalized consultation services",
];

const steps = [
  {
    number: "01",
    title: "Book Consultation",
    description:
      "Tell us about your farm challenges, goals, or agricultural needs.",
  },
  {
    number: "02",
    title: "Farm Assessment",
    description:
      "Our experts assess your farm operations and identify opportunities for improvement.",
  },
  {
    number: "03",
    title: "Expert Recommendations",
    description:
      "Receive practical agricultural guidance tailored to your specific needs.",
  },
  {
    number: "04",
    title: "Implementation Support",
    description:
      "We guide you in applying best farming practices for better results.",
  },
];

const FarmConsultation = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto text-white">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Our Services
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Farm Consultation
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            Get expert agricultural guidance, farm management support, and
            practical solutions to improve productivity and achieve better farm
            outcomes.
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
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1974&auto=format&fit=crop"
            alt="Farm Consultation"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />

          <div>
            <p className="text-green-700 uppercase tracking-widest font-semibold mb-3">
              Service Overview
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Professional Agricultural Consultation
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Alifirm provides expert farm consultation services to help
              farmers, agribusinesses, and agricultural investors improve
              productivity and efficiency through professional guidance.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              From crop management and livestock practices to farm planning and
              operational improvements, we provide practical solutions tailored
              to your farming needs.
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
              Why Use Our Farm Consultation Service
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
                  Helping farms achieve better productivity and long-term
                  agricultural success.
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
              Agricultural Expertise You Can Trust
            </h2>

            <div className="space-y-5">
              {[
                "Experienced agricultural experts",
                "Tailored farm recommendations",
                "Practical problem-solving",
                "Sustainable farming guidance",
                "Improved productivity strategies",
                "Support for crop & livestock farming",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <FaCheckCircle className="text-green-700 text-xl" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1974&auto=format&fit=crop"
            alt="Farm Experts"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-20 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Need Expert Farm Guidance?
          </h2>

          <p className="text-green-50 text-lg mb-10">
            Let Alifirm help you improve productivity with trusted agricultural
            consultation and farm management support.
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

export default FarmConsultation;