import React from "react";

const Navbar = ({ setCurrentPage }) => {
  return (
    <nav className="bg-black text-white py-4 px-6 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">ProdHouse</div>
        <ul className="flex space-x-1 md:space-x-6">
          <li>
            <button 
              onClick={() => setCurrentPage("about")}
              className="px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              About
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage("services")}
              className="px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              Services
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage("contact")}
              className="px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              Contact
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage("booking")}
              className="px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              Booking
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage("catalogue")}
              className="px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium"
            >
              Catalogue
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;