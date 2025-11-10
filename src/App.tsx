import React from "react";

const services = [
  {
    title: "Logistics",
    description:
      "Reliable logistics solutions to deliver your products safely and on time.",
  },
  {
    title: "Grocery Retail",
    description:
      "Fresh groceries sourced from trusted farms delivered to your stores.",
  },
  {
    title: "Cereal Retail",
    description: "Premium cereals for your customers, directly from the farm.",
  },
];

function App() {
  return (
    <div className="bg-gray-900 text-yellow-400 min-h-screen font-sans">
      {/* 🌿 Navbar */}
      <nav className="flex flex-col md:flex-row justify-between items-center py-6 px-6 md:px-12 border-b border-yellow-600 text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-0 hover:text-yellow-300 transition">
          Shallom Holdings
        </h1>
        <ul className="flex flex-wrap justify-center gap-4 md:gap-8">
          {["Home", "Services", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="hover:text-yellow-300 cursor-pointer text-lg transition-colors duration-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* 🏞️ Hero Section */}
      <section
        className="text-center py-20 px-4 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image/TRUCK.jpg')" }}
      >
        <div className="bg-black/50 py-20 px-4 transition duration-500 hover:bg-black/60">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white transition-transform duration-300 hover:scale-105">
            Welcome to Shallom Holdings
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto mb-8 text-gray-200">
            We are your trusted partner in logistics and farm produce retail.
            Quality, reliability, and excellence are our promise.
          </p>
          <button className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-md hover:bg-yellow-300 transition transform hover:scale-105">
            Get Started
          </button>
        </div>
      </section>

      {/* 🧩 Services Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-900">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 hover:text-yellow-300 transition">
          Our Services
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:bg-gray-700 transition transform hover:-translate-y-2 duration-300"
            >
              <h4 className="text-2xl font-semibold mb-4 text-yellow-400 hover:text-yellow-300 transition">
                {service.title}
              </h4>
              <p className="text-gray-300 text-sm md:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 🌾 About Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-800 text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-8 hover:text-yellow-300 transition">
          About Us
        </h3>
        <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed hover:scale-[1.01] transition-transform duration-300">
          Shallom Holdings is a diversified company focused on providing top-notch logistics
          services and delivering fresh farm produce to the retail market. Our mission is to
          bridge the gap between the farm and the consumer with integrity and quality.
        </p>
      </section>

      {/* 📞 Contact Form Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-900 text-yellow-400">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 hover:text-yellow-300 transition">
          Contact Us
        </h3>
        <form
          className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-xl shadow-lg"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message sent successfully!");
          }}
        >
          <div className="mb-6">
            <label className="block mb-2 text-yellow-300" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-yellow-600 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-yellow-300" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-yellow-600 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-yellow-300" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className="w-full px-4 py-2 h-32 rounded-md bg-gray-900 border border-yellow-600 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-md hover:bg-yellow-300 transition transform hover:scale-105"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* ⚓ Footer */}
      <footer className="border-t border-yellow-600 py-8 px-8 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Shallom Holdings. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
