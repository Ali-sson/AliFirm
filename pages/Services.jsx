import React from "react";
import { Link } from "react-router-dom";
import {
  FaStore,
  FaTruck,
  FaLeaf,
  FaUsers,
  FaLaptopCode,
  FaSeedling,
  FaArrowRight,
} from "react-icons/fa";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

const services = [
  {
    icon: <FaStore />,
    title: "Agricultural Marketplace",
    description:
      "Buy and sell agricultural products through a trusted and modern digital marketplace built for farmers, suppliers, and buyers.",
        link: "/services/agricultural-marketplace",
  },
  {
    icon: <FaSeedling />,
    title: "Produce Sourcing",
    description:
      "We help businesses and individuals source quality agricultural produce directly from verified farmers and suppliers.",
       link: "/services/product-sourcing",
  },
  {
    icon: <FaTruck />,
    title: "Logistics Support",
    description:
      "Efficient logistics and delivery coordination to ensure agricultural products move safely and on time.",
      link: "/services/logistics-support",
    },
  {
    icon: <FaLeaf />,
    title: "Farm Consultation",
    description:
      "Get expert agricultural guidance, farm management support, and practical solutions to improve productivity.",
      link: "/services/farm-consultation",
    },
  {
    icon: <FaUsers />,
    title: "Buyer & Supplier Connection",
    description:
      "We bridge the gap between buyers, suppliers, distributors, and farmers through trusted networking opportunities.",
       link: "/services/buyer-supplier-connection",
      },
  {
    icon: <FaLaptopCode />,
    title: "Digital Agricultural Solutions",
    description:
      "Technology-driven tools and digital solutions designed to modernize agricultural operations and market access.",
        link: "/services/digital-agricultural-solutions",
    },
];



const Services = () => {
  return (

    <>
    <Hero
  title="Our Services"
  description="Delivering smart agricultural solutions that connect farmers, buyers, suppliers, and businesses through innovation and trusted services."
  imageUrl="https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1974&auto=format&fit=crop"
/>
   
    

    <section className="bg-[#f8faf7] py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-3">
            Our Services
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            What Alifirm Offers
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Delivering smart agricultural solutions that connect farmers,
            buyers, suppliers, and businesses through innovation and trusted
            services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Top Image Area */}
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-white shadow-md flex items-center justify-center text-5xl text-green-700 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* CTA Button */}
                {/* <button className="inline-flex items-center gap-2 text-green-700 font-semibold hover:gap-3 transition-all duration-300">
                  Learn More
                  <FaArrowRight className="text-sm" />
                </button> */}



                <Link
                     to={service.link}
                     className="inline-flex items-center gap-2 text-green-700 font-semibold hover:gap-3 transition-all duration-300"
>
                     Learn More

  <FaArrowRight className="text-sm" />
</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <Footer />
     </>
  );
};

export default Services;