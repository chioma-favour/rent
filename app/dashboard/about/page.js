"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-100 py-16 px-6 md:px-20">
      {/* Page Heading */}
      <section className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-6">
          About <span className="text-gray-600">RentSmart</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">
          Making luxury and comfort accessible across Nigeria’s finest cities.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
        <div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            At RentSmart, we are redefining the apartment rental experience. 
            Our mission is to provide tenants and property owners with a seamless, 
            transparent, and stress-free way of connecting. We believe that 
            finding a perfect home should be as enjoyable as living in it.
          </p>
        </div>
        <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-md">
          <Image src="/bg4.jpg" alt="Luxury Apartment" fill className="object-cover" />
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-2xl font-semibold text-gray-700 mb-10">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-600 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-white mb-3">Trust</h3>
            <p className="text-gray-200">
              We ensure that every property listed is verified, giving our 
              clients peace of mind when making choices.
            </p>
          </div>
          <div className="bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-white mb-3">Luxury</h3>
            <p className="text-gray-200">
              From Enugu to Lagos, we showcase apartments that meet the highest 
              standards of comfort and design.
            </p>
          </div>
          <div className="bg-gray-600 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-white mb-3">Innovation</h3>
            <p className="text-gray-200">
              Our platform is built to make searching, comparing, and renting 
              apartments smarter and faster.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto text-center bg-gray-700 text-white py-12 px-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Find Your Perfect Home Today</h2>
        <p className="text-lg mb-6">
          Join thousands of satisfied renters who discovered their dream homes 
          with RentSmart. Start your journey with us now.
        </p>
        <button className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow hover:bg-gray-500 transition transform hover:scale-105">
          Explore Apartments
        </button>
      </section>
    </main>
  );
}
