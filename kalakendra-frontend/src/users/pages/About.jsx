import React from "react";
import Header from "../components/Header";
import PageFooter from "../../components/PageFooter";
import { Link } from "react-router-dom";


function About() {
  return (
    <div>
      <Header />
      <section
        className="text-white py-20 px-4 md:px-20 min-h-[60vh] flex flex-col justify-center items-center bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/98/96/8f/98968fd4cdeeb3302a2791b2e7cb9a02.jpg')", 
        }}
      >
        <div className="bg-black/50 w-full  absolute top-0 left-0 z-0"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            About KalaKendra
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-white/90 mx-auto">
            KalaKendra is more than a platform—it's a vibrant digital bridge
            connecting India's heritage artists and performers with the world.
            We empower event organizers, temples, cultural institutions,
            tourists, and art-lovers to discover, experience, and support
            traditional performing arts with ease and transparency.
          </p>
        </div>
      </section>


      <section className="py-16 px-4 md:px-20 bg-white text-[#6E0D25]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-rose-800">Our Mission</h2>
            <p className="mb-4">
              KalaKendra is committed to <span className="font-semibold ttext-rose-800">preserving culture</span>, <span className="font-semibold text-[#d62e61]">promoting traditional artists</span>, and <span className="font-semibold text-[#d62e61]">making Indian artforms accessible</span> in the digital era.
            </p>
            <ul className="list-disc ml-6 mb-4">
              <li>Empower classical, folk, and ritual artists with new opportunities</li>
              <li>Make bookings for events, temples, and cultural functions seamless</li>
              <li>Bridge the gap between tradition and technology</li>
            </ul>
            <div className="font-semibold mt-4">
              <span className="text-rose-800">KalaKendra</span>: Where Art Lives.
            </div>
          </div>
          <img
            src="https://miro.medium.com/v2/resize:fit:820/0*rLCbwQ9g5onZchLQ.jpg"
            className="rounded-2xl shadow-lg"
            alt="Traditional Artist"
          />
        </div>
      </section>

      <section className="py-16 bg-pink-50 px-4 md:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-rose-800 mb-8 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-5 text-lg">
                <li>
                  <span className="font-bold text-rose-800">Culturally Rooted:</span> Platform focused exclusively on Indian performing arts—dance, music, ritual, and folk.
                </li>
                <li>
                  <span className="font-bold text-rose-800">All-in-One Artist Booking:</span> Browse, filter, and book authentic performers for festivals, events, and celebrations.
                </li>
                <li>
                  <span className="font-bold text-rose-800">Digital Portfolios:</span> Photos, awards, videos, experience, and ratings for every artist.
                </li>
                <li>
                  <span className="font-bold text-rose-800">Safe Payments & Invoicing:</span> Secure transactions, digital receipts, and instant PDF downloads.
                </li>
                <li>
                  <span className="font-bold text-rose-800">Real-Time Communication:</span> Chat, notifications, and status updates for every booking.
                </li>
                <li>
                  <span className="font-bold text-rose-800">Admin-Managed Subscriptions:</span> Organizers can unlock more features and premium access with flexible plans.
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://th-i.thgim.com/public/migration_catalog/article14118788.ece/alternates/LANDSCAPE_1200/HYF18NENITA_PRAVEEN_BY_NIKHIL_DEV"
                className="rounded-lg shadow"
                alt="Performance"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 md:px-20 bg-white text-rose-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-rose-800 mb-6 text-center">Our Story & Team</h2>
          <p className="mb-6 text-center">
            KalaKendra started as a student-driven project to support artists whose voices often remain unheard. We are a passionate group of cultural enthusiasts, technologists, and designers—committed to a vision of <span className="font-bold text-[#d62e61]">‘Art for All, Everywhere’.</span>
          </p>
          <ul className="max-w-2xl mx-auto mb-8">
            <li className="mb-2">👩‍💻 <span className="font-semibold">Developers and Designers:</span> Student technologists building with React, Node, MongoDB & more</li>
            <li className="mb-2">🎨 <span className="font-semibold">Art Lovers & Advisors:</span> Local artists, teachers, and community mentors guiding our features and focus</li>
          </ul>
          <div className="text-lg text-center font-semibold">
            <span className="text-rose-800">KalaKendra</span> is proud to help preserve the rhythm, color, and passion of Indian performance for a new digital generation.
          </div>
        </div>
      </section>

      <section className="py-16 px-4 md:px-20 bg-pink-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-rose-800 mb-4">Join Us on the Journey</h2>
          <p className="text-md md:text-lg mb-6">
            Whether you’re a performer, an organizer, or an admirer of Indian heritage—KalaKendra welcomes you! Register today, explore our artists, or get in touch to learn more about our vision.
          </p>
          <Link to="/contact">
            <button className="bg-rose-800 hover:bg-pink-900 text-white font-semibold px-8 py-3 rounded-full text-lg shadow transition duration-300">
              Contact Us
            </button>
          </Link>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}

export default About;
