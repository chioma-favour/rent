"use client";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 pt-24">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Find Your Perfect Shortlet Apartment
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Explore our wide range of luxury and affordable apartments across
          Nigeria. From city centers to quiet neighborhoods, we’ve got you
          covered.
        </p>
      </section>

      
      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative w-full h-60">
            <Image
              src="/sitting4.jpg"
              alt="Apartment in Abuja"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Maitama, Abuja
            </h2>
            <p className="text-gray-600 mt-2">
              Two-bedroom apartment with modern amenities, 24/7 electricity, and
              water supply.
            </p>
            <p className="text-sm text-green-600 mt-2">Available: Yes</p>
            <Link
              href="/apartments"
              className="inline-block mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-900 transition"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Apartment 2 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative w-full h-60">
            <Image
              src="/sitting5.jpg"
              alt="Apartment in Lagos"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Victoria Island, Lagos
            </h2>
            <p className="text-gray-600 mt-2">
              Luxury apartment with sea view, modern kitchen, and 24/7 security.
            </p>
            <p className="text-sm text-green-600 mt-2">Available: Yes</p>
            <Link
              href="/apartments"
              className="inline-block mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-900 transition"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Apartment 3 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative w-full h-60">
            <Image
              src="/sitting3.jpg"
              alt="Apartment in Enugu"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800">Enugu</h2>
            <p className="text-gray-600 mt-2">
              Affordable 2-bedroom apartment in a quiet neighborhood with
              reliable facilities.
            </p>
            <p className="text-sm text-green-600 mt-2">Available: Yes</p>
            <Link
              href="/apartments"
              className="inline-block mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-900 transition"
            >
              View Details
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
