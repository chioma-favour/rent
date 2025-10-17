"use client";

export default function ContactPage() {

const emailSubmit =()=>{
  window.location.href = "mailto:okolif068@gmail.com"
}

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-6 py-12 pt-20">
  
      <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-6 text-center">
        Contact Us
      </h1>
      <p className="text-lg text-gray-600 mb-12 max-w-2xl text-center">
        We’d love to hear from you! Fill out the form below and our team will
        get back to you as soon as possible.
      </p>

    
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-gray-200">
        <form className="space-y-6">
      
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full border border-gray-300 text-black rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border border-gray-300  text-black rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-500 outline-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              className="w-full border border-gray-300 text-black rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-500 outline-none resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={emailSubmit}
            type="submit"
            className="w-full bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info */}
      <div className="mt-12 text-center text-gray-600">
        <p className="mb-2">📍 Location: Lagos, Nigeria</p>
        <p className="mb-2">📞 Phone: +234 902 345 6789</p>
        <p>📧 Email: info@yrentsmart.com</p>
      </div>
    </main>
  );
}
