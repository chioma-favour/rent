"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";

export default function Landing() {
  const [open, setOpen] = useState(false);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-6 pt-24 bg-[url('/bg2.jpg')] bg-cover bg-center">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero Section */}
      <div className="relative z-10 text-center max-w-2xl px-2 md:px-0">
        <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
          WELCOME TO RENTSMART
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-200 drop-shadow">
          Your one-stop solution for finding the perfect shortlet rental.
        </p>
        <p className="mt-2 text-base md:text-lg text-gray-200 drop-shadow">
          Services are tailored to meet your needs.
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <Link
            href="/dashboard/apartments"
            className="px-5 md:px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl shadow-lg hover:bg-gray-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* 📢 Urgent Info Marquee */}
      <div className="relative z-10 mt-10 w-full">
        <marquee
          behavior="scroll"
          direction="left"
          className="bg-gray-500 text-white py-2 text-sm md:text-lg font-semibold"
        >
          24/7 electricity ⚡ | Constant water 💧 | Call: 07081843329 for urgent
          reply 📞 | Locations: Abuja, Anambra, Lagos, Asaba, Port Harcourt,
          Owerri, Enugu (Nigeria).
        </marquee>
      </div>

      {/* Featured Apartments Slider */}
      <div className="relative z-10 mt-12 w-full max-w-6xl px-2 md:px-0">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <Link href="/dashboard/apartments">
              <div className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                <div className="relative w-full h-48 md:h-56">
                  <Image
                    src="/bg1.jpg"
                    alt="Abuja Apartment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                    Maitama, Abuja
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm md:text-base">
                    Two bedroom apartment with modern amenities.
                  </p>
                  <p className="text-xs md:text-sm text-green-600 mt-2">
                    Available: Yes
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <Link href="/dashboard/apartments">
              <div className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                <div className="relative w-full h-48 md:h-56">
                  <Image
                    src="/bg2.jpg"
                    alt="Lagos Apartment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                    Victoria Island, Lagos
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm md:text-base">
                    Luxury apartment with sea view and 24/7 security.
                  </p>
                  <p className="text-xs md:text-sm text-green-600 mt-2">
                    Available: Yes
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <Link href="/dashboard/apartments">
              <div className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                <div className="relative w-full h-48 md:h-56">
                  <Image
                    src="/bg3.jpg"
                    alt="Enugu Apartment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                    Enugu
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm md:text-base">
                    Affordable 2-bedroom apartment in a quiet neighborhood.
                  </p>
                  <p className="text-xs md:text-sm text-green-600 mt-2">
                    Available: Yes
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>

          {/* Slide 4 */}
          <SwiperSlide>
            <Link href="/dashboard/apartments">
              <div className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                <div className="relative w-full h-48 md:h-56">
                  <Image
                    src="/bg4.jpg"
                    alt="Port Harcourt Apartment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                    Port Harcourt
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm md:text-base">
                    3-bedroom duplex with steady power supply.
                  </p>
                  <p className="text-xs md:text-sm text-green-600 mt-2">
                    Available: Yes
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>

        <button className="custom-prev absolute top-1/2 -left-5 md:-left-10 transform -translate-y-1/2 bg-gray-800 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-gray-900 z-20">
          <ChevronLeft size={24} />
        </button>
        <button className="custom-next absolute top-1/2 -right-5 md:-right-10 transform -translate-y-1/2 bg-gray-800 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-gray-900 z-20">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* About Us Section */}
      <div className="relative z-10 mt-16 w-full flex flex-col items-center px-2 md:px-0">
        <button
          onClick={() => setOpen(!open)}
          className="px-5 md:px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl shadow-md hover:bg-gray-900 transition"
        >
          {open ? "Hide About Us" : "Show About Us"}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="relative mt-6 w-full max-w-6xl rounded-2xl overflow-hidden shadow-xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/bg13.jpg')" }}
              ></div>

              <div className="absolute inset-0 bg-black/50"></div>

              <div className="relative z-10 p-6 md:p-10 text-center text-white space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold">
                  About RentSmart
                </h2>
                <p className="max-w-3xl mx-auto text-base md:text-lg">
                  At RentSmart, we simplify shortlet rentals across Nigeria.
                  Our mission is to provide seamless, reliable, and affordable
                  housing solutions in major cities. Whether you’re on vacation,
                  a business trip, or relocating, we’ve got you covered with
                  modern and secure apartments.
                </p>

                {/* Horizontal scrollable gallery */}
                <div className="flex justify-center gap-4 overflow-x-auto p-2 md:p-4">
                  <img
                    src="/view1.jpg"
                    alt="Our Team 1"
                    className="w-40 h-32 md:w-56 md:h-40 object-cover rounded-xl shadow-md"
                  />
                  <img
                    src="/view2.jpg"
                    alt="Our Team 2"
                    className="w-40 h-32 md:w-56 md:h-40 object-cover rounded-xl shadow-md"
                  />
                  <img
                    src="/veiw3.jpg"
                    alt="Our Team 3"
                    className="w-40 h-32 md:w-56 md:h-40 object-cover rounded-xl shadow-md"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
