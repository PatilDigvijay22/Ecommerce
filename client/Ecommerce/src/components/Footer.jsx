import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaShoppingBag,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-10 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600 rounded-full blur-3xl"></div>
      </div>
      
      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_1px,transparent_1px),linear-gradient(90deg,transparent_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Column 1 */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-primary to-purple-600 rounded-lg">
              <FaShoppingBag className="text-white text-xl" />
            </div>
            <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ecommerce<span className="text-primary">Cart</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm leading-6">
            Premium lifestyle products for everyone — quality you can trust,
            pricing you'll love.
          </p>
        </div>

       
       

        {/* Column 4 */}
       <div className=" lg:right-6 lg:left- lg:w-80">
  <div className="bg-gradient-to-b from-gray-900/90 to-black/90 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-2xl">
    <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
      <span className="w-2 h-2 bg-primary rounded-full"></span>
      Newsletter
    </h3>
    <p className="text-gray-300 text-sm mb-4">
      Subscribe for exclusive deals & updates
    </p>
    <div className="space-y-3">
      <input
        type="email"
        placeholder="your@email.com"
        className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary w-full"
      />
      <button className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-purple-700 hover:to-primary-dark py-3 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-lg">
        Join Now
      </button>
    </div>
  </div>
</div>
      </div>

      {/* Divider */}
      <div className="relative z-10 border-t border-white/10 mt-12 mb-8"></div>

      {/* Social + Copyright */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-4">
          <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition duration-300">
            <FaFacebook className="hover:text-white cursor-pointer transition" />
          </div>
          <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition duration-300">
            <FaInstagram className="hover:text-white cursor-pointer transition" />
          </div>
          <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition duration-300">
            <FaTwitter className="hover:text-white cursor-pointer transition" />
          </div>
          <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition duration-300">
            <FaLinkedin className="hover:text-white cursor-pointer transition" />
          </div>
        </div>
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} LuxeCart — All rights reserved.
        </p>
      </div>

      {/* Decorative dots */}
      <div className="absolute bottom-6 left-10 w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
      <div className="absolute top-10 right-10 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
    </footer>
  );
};

export default Footer;