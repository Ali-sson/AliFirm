import React from 'react'
import Hero from '../components/Hero'
import CardHome from '../components/CardHome'
import Footer from '../components/Footer'
import { Leaf, Tractor, ShoppingCart, Users, icons, UserCircle  } from "lucide-react";
import Image from '../assets/hero-farm.jpg'

function Home() {

  // stats section 

  const stats = [
    {id: 1, label: "Farmers Empowered", rate: "11,000+"},
    {id: 2, label: "Tons Traded Anually", rate: "85,000+"},
    {id: 3, label: "Markets Partners", rate: "100+"},
    {id: 4, label: "Farmers Satisfaction", rate: "340+"},
  ];

  const testimonials = [
    {
      id: 1,
      name: "John Benjamin",
      role: "Maize Farmer, Kaduna",
      content: "Before partnering with them, I was selling my maize at a fraction of the market price. Now I earn three times more and have consistent buyers every season.",
      icon: UserCircle
    },

    { 
      id: 2,
      name:  "David Okonkwo",
      role: "Retail Buyer, Lagos",
      content: "Their logistics network is a game-changer. We source fresh produce from hundreds of farmers and it arrives at our stores in perfect condition, every time.",
      icon: UserCircle
    },

    { 
      id: 3,
      name:  "Sarah Johnson",
      role: "Export Agent, Enugu",
      content: "Their certification and traceability systems have opened up new international markets for my produce. I've seen a significant increase in exports since partnering with them.",
       icon: UserCircle
    }
  ];

  return (
  <>
    <Hero 
    className= "h-[90vh] md:h-[100vh]"
    header={"Empowering Agriculture"}
    image={Image}
      title={
    <>
      Bridging Markets <br /> & Farmers
    </>
   
  }
    description={"We connect smallholder farmers directly to buyers, ensuring fair prices, reducing waste, and building sustainable agricultural supply chains across the region."}
    showButtons={true}
    />

    <div className='bg-[#F5F5F5]'>
        <h1 className='text-green-700 text-center font-semibold uppercase tracking-wider mb-3 pt-30'>What we do</h1>
<p className=' text-center font-bold mt-4 text-4xl md:text-4xl'>Our Key Services</p>
    </div>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-2 pb-30 pt-10 bg-[#F5F5F5]'>
        <CardHome services = "Farm Advisory" description="Expert guidance on crop selection, sustainable practices, 
        and yield optimization for smallholder farmers." Icon={Leaf} />

            <CardHome services = "Market Access" description="Direct connections to wholesale buyers, retailers, and 
            export markets — cutting out costly middlemen." Icon={ShoppingCart} />

            <CardHome services = "Logistics & Distribution" description="End-to-end cold chain and transport solutions to 
            get fresh produce from farm to market efficiently." Icon={Tractor} />

                <CardHome services = "Quality Assurance" description="Rigorous grading, certification support, and traceability
                 systems that build buyer confidence" Icon={Users} />
    </div>

   <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center py-20 bg-green-900">
  {stats.map((stat) => (
    <div key={stat.id}>
      <p className="text-3xl font-bold text-white">{stat.rate}</p>
      <p className="text-white">{stat.label}</p>
    </div>
  ))}
</div>

<div className="p-10 bg-[#F5F5F5] ">
  <p className="text-green-700 text-center font-semibold uppercase tracking-wider mb-3 pt-30">Testimonials.</p>
  <h2 className="font-bold mt-4 mb-8 text-center text-3xl md:text-4xl">What Our Farmers Say</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10 pb-20">
    {testimonials.map((testimonial) => (
      <div key={testimonial.id} className="bg-[#E8F5E9] py-10 px-10 rounded-lg shadow-md">
        {testimonial.icon && <testimonial.icon className="w-12 h-12 text-green-600 mb-4" />}
        <p className="text-gray-600 italic">"{testimonial.content}"</p>
        <p className="font-bold mt-4">{testimonial.name}</p>
        <p className="text-green-600">{testimonial.role}</p>
      </div>
    ))}
  </div>
</div>

    <Footer />
</>
  )
}

export default Home