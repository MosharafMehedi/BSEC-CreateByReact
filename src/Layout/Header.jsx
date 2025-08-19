import React from "react";
import { FaUserCircle } from "react-icons/fa";

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <div className="p-4 bg-[#0192D5] w-full h-auto sm:h-16 flex justify-between items-center">
      <div className="flex items-center">
        {/* Mobile menu button */}
        <button
          className="sm:hidden text-white mr-4"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <img src="/Banner.webp" alt="Logo" className="h-10" />
      </div>

      {/* Fake User Section */}
      <div className="flex items-center space-x-3">
        <FaUserCircle className="text-gray-600 text-3xl" />
        <button className="text-black-600 hover:text-blue-800 leading-tight text-center transition duration-200">
          Fake
          <br />
          User
        </button>
      </div>
    </div>
  );
};

export default Header;
