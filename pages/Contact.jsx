import React from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <main className="bg-[#f8faf7] text-gray-900">
      {/* HERO */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 py-28 px-6 lg:px-20 text-white">
        <div className="max-w-7xl mx-auto">
          <p className="uppercase tracking-widest text-green-200 font-semibold mb-4">
            Contact Us
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Let’s Talk Agriculture
          </h1>

          <p className="text-lg md:text-xl text-green-50 max-w-3xl leading-relaxed">
            Have questions, partnership inquiries, or need agricultural
            support? Reach out to us and our team will be glad to assist you.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
          {/* LEFT SIDE */}
          <div>
            <p className="uppercase tracking-widest text-green-700 font-semibold mb-3">
              Get In Touch
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We’d Love To Hear From You
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Whether you're a farmer, buyer, supplier, investor, or partner,
              Alifirm is here to connect and support you.
            </p>

            {/* Contact Cards */}
            <div className="space-y-5">
              <div className="bg-white p-5 rounded-3xl shadow-sm border flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <FaPhoneAlt className="text-green-700 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">+234 908 021 220</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl shadow-sm border flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <FaEnvelope className="text-green-700 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-gray-600">
                    alifirm228@gmail.com
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl shadow-sm border flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-green-700 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Location</h3>
                  <p className="text-gray-600">
                    Kaduna, Nigeria
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-10">
              <h3 className="font-semibold text-xl mb-5">
                Follow Us
              </h3>

              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-white shadow border flex items-center justify-center hover:bg-green-700 hover:text-white transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-white shadow border flex items-center justify-center hover:bg-green-700 hover:text-white transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-white shadow border flex items-center justify-center hover:bg-green-700 hover:text-white transition"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-white shadow border flex items-center justify-center hover:bg-green-700 hover:text-white transition"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl border">
            <h3 className="text-3xl font-bold mb-8">
              Send Us A Message
            </h3>

            <form className="space-y-6">
              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Message subject"
                  className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full font-semibold transition w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer/>
    </main>
  );
};

export default Contact;