


import React from 'react'
import Hero from '../components/Hero'
import AboutImage from '../assets/about-Hero.jpg'
import { FaBullseye, FaEye } from "react-icons/fa";
import Footer from '../components/Footer';
import CoreValues from '../components/CoreValues';
import WhyChooseUs from '../components/WhyChooseUi';


function About() {
  return (
    <>
  <Hero
  title="About Us"
  description="At Alifirm Enterprises, we are committed to transforming the agricultural landscape by bridging the gap between farmers and markets."
  imageUrl="https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1974&auto=format&fit=crop"
/>
  
        
    <section className='flex flex-col md:flex-row justify-evenly gap-10 mt-20 md:mt-30 px-6 md:px-20'>
      <div className='flex-1'>
        <img src={AboutImage} alt="" className='w-200' />
         {/* <img src={AboutImage} alt="" className='w-100 ml-50 py-10' /> */}
        
      </div>

      <div className='flex-1'>
        {/* font-[DM_Serif_Display] */}
        <h1 className='text-green-700 font-semibold uppercase tracking-wider mb-3 '>About Us</h1>
        <h2 className='text-3xl uppercase font-semibold mb-4'>Welcome to <span className='text-[#D19A47]'>AliFirm Enterprise</span></h2>
        <p className='mb-4 leading-loose text-gray-600'>At Alifirm Enterprises, we are committed to transforming the agricultural landscape by bridging the gap between farmers and markets.
           We ensure that farmers receive fair value for their produce while giving buyers access to reliable, verified suppliers.</p>

           <p className='mb-4 leading-loose text-gray-600'>Our platform empowers farmers by providing accurate, real-time market price updates, improving transparency, and enabling smarter decision-making. Beyond access to markets, we advocate for farmers—amplifying their voices 
            and ensuring they are seen, heard, and fairly represented within the agricultural value chain.</p>

            <p className='leading-loose text-gray-600'>Alifirm is more than a marketplace; it is a growing ecosystem designed to support farmers with the information, tools,
               and connections they need to thrive in a modern agricultural economy.</p>
      </div>
    </section>

     <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Mission Card */}
        <div className="bg-[#E8F5E9] p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          
          {/* Icon */}
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 text-green-600 mb-6">
            <FaBullseye className="text-3xl" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Our Mission
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 leading-relaxed">
            Our mission is to empower farmers and agribusinesses by providing
            reliable market information, connecting trusted buyers and suppliers,
            and creating opportunities that promote sustainable agricultural growth.
          </p>
        </div>

        {/* Vision Card */}
        <div className="bg-[#E8F5E9] p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          
          {/* Icon */}
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 text-green-600 mb-6">
            <FaEye className="text-3xl" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Our Vision
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 leading-relaxed">
            Our vision is to become a leading agricultural platform that transforms
            the farming ecosystem across Africa through innovation, transparency,
            and accessible market opportunities for every farmer.
          </p>
        </div>

      </div>
    </section>

    <CoreValues />

    <WhyChooseUs />
    <Footer />


    </>
  )
}

export default About