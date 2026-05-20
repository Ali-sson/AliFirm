import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white text-[#2E7D32] px-6 py-1 z-50 relative">
      <div className="flex items-center justify-between">
        
        <img src={logo} alt="Logo" className="h-15 w-30" />

        {/* Desktop */}
        <div className="hidden md:flex space-x-6 font-semibold text-base">
          <Link className="hover:text-[#1e5d20]" to="/">Home</Link>
          <Link className="hover:text-[#1e5d20]" to="/about">About</Link>
          <Link className="hover:text-[#1e5d20]" to="/services">Services</Link>
          <Link className="hover:text-[#1e5d20]" to="/requestpage">Buy/Sell</Link>
          <Link className="hover:text-[#1e5d20]" to="/contact">Contact</Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden cursor-pointer  text-2xl focus:outline-none">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="hidden md:block border-2 border-[#2E7D32] rounded-full px-4 py-2 bg-[#2E7D32] text-white cursor-pointer hover:bg-[#1e5d20]">
          Partner With Us
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full h-screen bg-[#2E7D32] text-white py-6 px-4 flex flex-col space-y-6 md:hidden">
          
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/services" onClick={closeMenu}>Services</Link>
          <Link to="/requestpage" onClick={closeMenu}>Buy/Sell</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>

        </div>
      )}
    </nav>
  );
}