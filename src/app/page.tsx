"use client";
import Image from "next/image";

export default function SpaceResearchCenter() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-800 to-blue-900 text-white">
      {/* Home Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-extrabold text-cyan-300 mb-3 animate-pulse">
          Space Research Center
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Exploring the secrets of the universe — one mission at a time.
        </p>
        <div className="flex justify-center mt-8">
          <Image
            src="/sp.jpg"
            alt="Space Research Center"
            width={700}
            height={400}
            className="rounded-2xl shadow-2xl border border-cyan-400 hover:scale-105 transition"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-8 md:px-20 bg-purple-900/40 mx-6 md:mx-20 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-bold text-cyan-300 text-center mb-6">
          About Us
        </h2>
        <p className="text-gray-200 text-justify leading-relaxed">
          The Space Research Center is dedicated to advancing knowledge about outer space,
          planetary systems, and cosmic phenomena. Our scientists and engineers
          work on satellite launches, deep-space missions, and astrophysics research
          to understand the mysteries of our universe.
        </p>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-8 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-cyan-300 mb-10">
          Ongoing Space Missions
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Image
            src="/m.jpg"
            alt="Lunar Mission"
            width={400}
            height={250}
            className="rounded-xl shadow-lg hover:scale-105 transition"
          />
          <Image
            src="/mi.jpg"
            alt="Satellite Launch"
            width={400}
            height={250}
            className="rounded-xl shadow-lg hover:scale-105 transition"
          />
          <Image
            src="/mis.jpg"
            alt="Mars Rover"
            width={400}
            height={250}
            className="rounded-xl shadow-lg hover:scale-105 transition"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-purple-900/40 mx-6 md:mx-20 rounded-3xl text-center shadow-xl">
        <h2 className="text-3xl font-bold text-cyan-300 mb-4">Contact Us</h2>
        <p className="text-gray-300 mb-6">
          Want to collaborate or learn more about our research? Reach out today!
        </p>
        <a
          href="mailto:info@spaceresearch.com"
          className="bg-cyan-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-cyan-600 transition"
        >
          info@spaceresearch.com
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 border-t border-purple-700 mt-10">
        © 2025 Space Research Center — Student Project
      </footer>
    </main>
  );
}
