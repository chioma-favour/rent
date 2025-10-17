"use client";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-600 text-gray-300 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white">RentSmart</h2>
          <p className="mt-3 text-sm">
            Find and book your dream shortlet apartments with ease. 
            Comfort, style, and convenience all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-purple-400">Home</Link></li>
            <li><Link href="/apartments" className="hover:text-purple-400">Apartments</Link></li>
            <li><Link href="/about" className="hover:text-purple-400">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-purple-400">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-2">
            <li><Link href="/faq" className="hover:text-purple-400">FAQ</Link></li>
            <li><Link href="/terms" className="hover:text-purple-400">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-purple-400">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
          <p className="flex items-center gap-2"><Phone size={16}/> +234 800 123 4567</p>
          <p className="flex items-center gap-2"><Mail size={16}/> support@rentsmart.com</p>

          <div className="flex space-x-4 mt-4">
            <Link href="https://facebook.com" target="_blank" className="hover:text-purple-400">
              <Facebook size={20}/>
            </Link>
            <Link href="https://twitter.com" target="_blank" className="hover:text-purple-400">
              <Twitter size={20}/>
            </Link>
            <Link href="https://instagram.com" target="_blank" className="hover:text-purple-400">
              <Instagram size={20}/>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} RentSmart. All rights reserved.
      </div>
    </footer>
  );
}
