"use client";

import {
  Menu,
  ShoppingCart,
  UserCircle2,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-white/70 border-b border-white/20 shadow-sm overflow-hidden">
      
      {/* Animated Bubble Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-40 h-40 bg-purple-300/30 blur-3xl rounded-full -top-10 left-10 animate-pulse" />

        <div className="absolute w-52 h-52 bg-indigo-300/20 blur-3xl rounded-full top-0 right-20 animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white font-black text-xl shadow-2xl group-hover:scale-110 transition duration-300">
              N
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-black via-gray-700 to-gray-500 bg-clip-text text-transparent">
                NAMO TAXI
              </h1>

              <p className="text-xs text-gray-500 font-medium -mt-1">
                Premium Car Rental
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-gray-700">
            
            <a
              href="#"
              className="relative hover:text-black transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              Home
            </a>

            <a
              href="#"
              className="relative hover:text-black transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              Cars
            </a>

            <a
              href="#"
              className="relative hover:text-black transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              Services
            </a>

            <a
              href="#"
              className="relative hover:text-black transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              Booking
            </a>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            
            {/* Cart */}
            <button className="relative bg-white/80 backdrop-blur-xl border border-gray-200 p-3 rounded-2xl shadow-sm hover:scale-105 hover:shadow-xl transition duration-300">
              
              <ShoppingCart className="w-5 h-5 text-gray-700" />

              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                2
              </span>
            </button>

            {/* Profile */}
            <button className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2.5 rounded-2xl font-semibold shadow-xl hover:scale-105 transition duration-300">
              
              <UserCircle2 className="w-5 h-5" />
              
              Profile
            </button>

            {/* Mobile Menu */}
            <button className="lg:hidden bg-white/80 border border-gray-200 p-3 rounded-2xl hover:scale-105 transition duration-300">
              
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}