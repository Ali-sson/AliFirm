import React from "react";
import logo from "../assets/logo.jpg"

function Footer() {
  return (
    <footer className="bg-green-900 text-gray-200 px-8 py-10 ">
      
      {/* Top Section */}
      <div className="flex flex-col gap-6 md:flex-row justify-between items-center mb-8">
        
        {/* Logo */}
        {/* <h1 className="text-2xl font-semibold text-white mb-4 md:mb-0">
          <img src={logo} alt="AgriLink Logo" />
        </h1> */}

        <img src={logo} alt="" className="w-20 " />

        {/* Nav Links */}
        <ul className="flex space-x-8 text-sm">
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Services</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
          <li className="hover:text-white cursor-pointer">Careers</li>
        </ul>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-500/30 mb-6"></div>

      {/* Bottom Section */}
      <p className="text-center text-sm text-gray-300">
        © 2026 AliFirm. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;