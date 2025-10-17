"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Brand */}
        <Link href="/" className="text-2xl font-bold text-gray-500">
          RentSmart
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link href="/dashboard/home" className="hover:text-gray-600 transition text-gray-500">Home</Link>
          <Link href="/dashboard/apartments" className="hover:text-gray-600 transition text-gray-500">Apartments</Link>
          <Link href="/dashboard/about" className="hover:text-gray-600 transition text-gray-500">About</Link>
          <Link href="/dashboard/contact" className="hover:text-gray-600 transition text-gray-500">Contact</Link>

          {/* Auth */}
          <div className="flex space-x-4">
            <Link 
              href="/dashboard/login" 
              className="px-4 py-2 rounded-lg border border-gray-400 text-gray-500 hover:bg-gray-100 hover:text-gray-500 transition"
            >
              Login
            </Link>
            <Link 
              href="/dashboard/signin" 
              className="px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-purple-700"
        >
          {isOpen ? <X size={28}/> : <Menu size={28}/> }
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col space-y-4 px-6 py-4">
            <Link href="/dashboard/home" onClick={() => setIsOpen(false)} className="hover:text-gray-600">Home</Link>
            <Link href="/dashboard/apartments" onClick={() => setIsOpen(false)} className="hover:text-gray-600">Apartments</Link>
            <Link href="/dashboard/about" onClick={() => setIsOpen(false)} className="hover:text-gray-600">About</Link>
            <Link href="/dashboard/contact" onClick={() => setIsOpen(false)} className="hover:text-gray-600">Contact</Link>

            {/* Mobile Auth */}
            <Link 
              href="/login" 
              onClick={() => setIsOpen(false)} 
              className="px-4 py-2 rounded-lg border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white transition"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              onClick={() => setIsOpen(false)} 
              className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
