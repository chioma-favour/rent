"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

// Sections for each state
const apartmentData = {
  Anambara: [
    {
      title: "Bedroom",
      images: ["/bedroom.jpg","/bedroom1.jpg"],
      description:
        "A luxurious bedroom in Enugu with modern lighting, spacious wardrobes, and relaxing tones.",
    },
    {
      title: "Parlour (Living Room)",
      images: ["/palour6.jpg", "/sitting3.jpg"],
      description:
        "A lavish parlour in Enugu designed with premium sofas, wide windows, and elegant finishing.",
    },
    {
      title: "Kitchen",
      images: ["/kitchen3.jpg", "/kitchen33.jpg"],
      description:
        "A modern Enugu kitchen with marble countertops, fitted cabinets, and integrated appliances.",
    },
    {
      title: "Bathroom",
      images: ["/bathroom2.jpg","/bathroom1.jpg"],
      description:
        "An Enugu bathroom fitted with marble walls, rainfall shower, and high-end fittings.",
    },
    {
      title: "Corridor",
      images: ["/pass2.jpg","/veiw5.jpg"],
      description:
        "A well-lit corridor in Enugu with recessed lighting and polished floors.",
    },
  ],

  Asaba: [
    {
      title: "Bedroom",
      images: ["/bedroom3.jpg", "/sitting6.jpg"],
      description:
        "A stylish Anambra bedroom with luxury furniture and warm lighting.",
    },
    {
      title: "Parlour (Living Room)",
      images: ["/palour6.jpg","/sitting11.jpg"],
      description:
        "An elegant Anambra parlour featuring stylish sofas and large windows.",
    },
    {
      title: "Kitchen",
      images: ["/kitchen2.jpg","/sitting12.jpg"],
      description:
        "A spacious Anambra kitchen with fitted cabinets and premium appliances.",
    },
    {
      title: "Bathroom",
      images: ["/bathroom1.jpg", "/bathroom3.jpg"],
      description:
        "A high-class Anambra bathroom with marble finishes and rainfall shower.",
    },
    {
      title: "Corridor",
      images: ["/veiw3.jpg","/pass1.jpg"],
      description:
        "Anambra corridor with modern lighting and polished tiles.",
    },
  ],

  "Port Harcourt": [
    {
      title: "Bedroom",
      images: ["/bedroom1.jpg","/sitting3.jpg"],
      description:
        "A Port Harcourt bedroom designed for comfort with luxury interiors.",
    },
    {
      title: "Parlour (Living Room)",
      images: ["/palour5.jpg","/sitting10.jpg"],
      description:
        "Spacious Port Harcourt parlour with luxury seating and artistic design.",
    },
    {
      title: "Kitchen",
      images: ["/veiw6.jpg","/veiw1.jpg"],
      description:
        "Modern Port Harcourt kitchen with integrated appliances and marble tops.",
    },
    {
      title: "Bathroom",
      images: ["/bathroom1.jpg","/bathroom3.jpg"],
      description:
        "Luxurious Port Harcourt bathroom styled like a 5-star hotel.",
    },
    {
      title: "Corridor",
      images: ["/sitting4.jpg","/pass2.jpg"],
      description:
        "Well-designed corridor with natural light and sleek finishing.",
    },
  ],

  Enugu: [
    {
      title: "Bedroom",
      images: ["/bedroom2.jpg","/bedroom2.jpg"],
      description:
        "An Asaba bedroom with soft tones, wardrobes, and cozy ambience.",
    },
    {
      title: "Parlour (Living Room)",
      images: ["/palour44.jpg","/palour4.jpg","/palour3.jpg"],
      description:
        "Stylish Asaba parlour with premium sofas and elegant decor.",
    },
    {
      title: "Kitchen",
      images: ["/kitchen1.jpg","/kitchen1.jpg"],
      description:
        "Functional Asaba kitchen designed with elegance and convenience.",
    },
    {
      title: "Bathroom",
      images: ["/bathroom3.jpg","/bathroom3.jpg"],
      description:
        "Asaba bathroom with modern fittings and rainfall shower system.",
    },
    {
      title: "Corridor",
      images: ["/pass1.jpg","/pass1.jpg"],
      description:
        "Bright corridor in Asaba with fine finishing and lighting.",
    },
  ],

  Lagos: [
    {
      title: "Bedroom",
      images: ["/bedroom5.jpg", "/bedroom4.jpg"],
      description:
        "A Lagos premium bedroom with expansive windows and modern interiors.",
    },
    {
      title: "Parlour (Living Room)",
      images: ["/veiw8.jpg","/veiw88.jpg"],
      description:
        "A Lagos parlour designed with luxurious seating and wide lighting.",
    },
    {
      title: "Kitchen",
      images: ["/kitchen3.jpg","/kitchen33.jpg"],
      description:
        "Spacious Lagos kitchen with marble finishing and fitted cabinets.",
    },
    {
      title: "Bathroom",
      images: ["/bathroom1.jpg","/bathroom3.jpg"],
      description:
        "A Lagos bathroom with modern luxury design and rainfall shower.",
    },
    {
      title: "Corridor",
      images: ["/veiw8888.jpg","/veiw88888.jpg"],
      description:
        "Polished Lagos corridor with modern design and lighting.",
    },
  ],
};

export default function ApartmentPage() {
  const [openState, setOpenState] = useState(null);
  const [openSection, setOpenSection] = useState(null);

  const toggleState = (state) => {
    setOpenState(openState === state ? null : state);
    setOpenSection(null);
  };

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-[url('/bg2.jpg')] py-10 px-4 md:px-16 mt-20">

      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">
        Luxury Apartment Locations
      </h1>

      <div className="space-y-6 max-w-4xl mx-auto">
        {Object.entries(apartmentData).map(([state, sections]) => (
          <div
            key={state}
            className="shadow-md rounded-2xl overflow-hidden"
          >
            {/* State Header */}
            <button
              onClick={() => toggleState(state)}
              className="w-full flex justify-between items-center p-5 text-left font-semibold text-lg 
                         bg-gray-600 text-white hover:bg-gray-500 active:animate-bounce"
            >
              {state}
              {openState === state ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>

            {/* State Content → Sections */}
            {openState === state && (
              <div className="p-5 border-t border-gray-300 space-y-4 bg-gray-100">
                {sections.map((section, index) => (
                  <div
                    key={index}
                    className="rounded-xl overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => toggleSection(index)}
                      className="w-full flex justify-between items-center p-4 text-left font-medium 
                                 bg-gray-700 text-white hover:bg-gray-600 active:animate-bounce"
                    >
                      {section.title}
                      {openSection === index ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    {openSection === index && (
                      <div className="p-4 border-t border-gray-300 space-y-4 transition-all duration-300 ease-in-out bg-white">
                        <p className="text-gray-700">{section.description}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {section.images.map((img, i) => (
                            <div
                              key={i}
                              className="relative w-full h-48 rounded-xl overflow-hidden"
                            >
                              <Image
                                src={img}
                                alt={`${section.title} ${i + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
