import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import PageFooter from '../../components/PageFooter';
import Header from '../components/Header';

function BookingPage() {
  const { id: artistId } = useParams(); // get artist id from URL if needed
  const [formData, setFormData] = useState({
    eventDate: '',
    eventTime: '',
    venue: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send booking data to backend API
    console.log('Booking Data:', { ...formData, artistId });
    alert('Booking confirmed!');
  };

  return (
    <div>
      <Header />

      <div className="min-h-screen flex flex-col bg-rose-50">
        <main className="flex-grow container mx-auto px-6 py-10">
          <h1 className="text-4xl font-bold text-center text-rose-700 mb-10 mt-15">
            Book a Performance
          </h1>

          <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="eventDate" className="block mb-2 text-gray-700 font-semibold">
                  Select Date
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-600"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="eventTime" className="block mb-2 text-gray-700 font-semibold">
                  Select Time
                </label>
                <input
                  type="time"
                  id="eventTime"
                  name="eventTime"
                  value={formData.eventTime}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-600"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="venue" className="block mb-2 text-gray-700 font-semibold">
                  Venue
                </label>
                <input
                  type="text"
                  id="venue"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter venue"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-600"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="description" className="block mb-2 text-gray-700 font-semibold">
                  Event Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the event details"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-600"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-rose-800 text-white py-3 rounded hover:bg-rose-900 transition text-lg font-semibold"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </main>

        <PageFooter />
      </div>
    </div>
  );
}

export default BookingPage;
