import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contacts", path: "/contact" },
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] bg-white rounded-full shadow-md">
      <div className="flex items-center justify-between px-6 md:px-10 py-2">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/logo1.png"
            alt="MindVeda"
            className="w-10 h-10 object-contain"
          />
          <span className="text-xl text-[#679F35] font-lato">MindVeda</span>
        </Link>

        <ul className="hidden md:flex font-poppins tracking-wide items-center ml-40 space-x-10 text-lg font-light ">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`transition ${location.pathname === link.path
                    ? "text-[#679F35] "
                    : "hover:text-[#679F35]"
                  }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden md:inline-block border-3 border-[#679F35] font-manrope font-semibold text-[#679F35] px-6  rounded-full"
        >
          Make Appointment
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl text-green-600 focus:outline-none"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white rounded-b-2xl shadow-md px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-lg ${location.pathname === link.path
                  ? "text-green-600 font-semibold"
                  : "text-gray-800 hover:text-green-500"
                }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block border-2 border-green-600 text-green-700 text-center py-2 rounded-full font-semibold hover:bg-green-500 hover:text-white transition-all"
          >
            Make Appointment
          </Link>
        </div>
      )}
    </nav>
  );
}
