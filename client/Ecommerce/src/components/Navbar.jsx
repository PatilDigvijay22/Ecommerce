import React from "react";
import { Link } from "react-router-dom";
import NavbarDropdown from "./NavbarDropdown.jsx";
import BasketIcon from "../assets/Basket.png";


const Navbar = () => {
  return (
    <nav className=" text-black sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-1 py-4 flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="text-2xl font-bold tracking-wide flex items-center gap-2">
          <img
            src={BasketIcon}
            alt="Basket"
            className="w-8 h-8 object-contain"
          />
          Ecommerce
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 text-base font-medium ml-auto">

          <Link to="/" className="hover:text-cta transition">Home</Link>
          <Link to="/products" className="hover:text-cta transition">Products</Link>
          <Link to="/cart" className="hover:text-cta transition">Cart</Link>
        </div>

        {/* Always show Dropdown */}
        <div className="flex items-center gap-6">
          <NavbarDropdown />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
