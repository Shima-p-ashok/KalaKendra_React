import React from 'react';
import Header from '../components/Header';
import PageFooter from '../../components/PageFooter';

function MyBooking() {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col">
      <Header />

      <main className="flex-grow mt-5 pt-20 px-4 md:px-20">

        <h1 className="text-3xl font-bold text-rose-700 mb-8 text-center">My Bookings</h1>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">


          <div className="bg-white border border-rose-200 rounded-xl shadow p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold bg-green-50 text-green-600 px-3 py-1 rounded">Confirmed</span>
                <span className="text-xs text-gray-500">BK-2024-0017</span>
              </div>
              <h3 className="font-bold text-rose-700 text-lg mb-1">Kalamandalam Gopi</h3>
              <p className="text-gray-800 mb-1">Kathakali • Thrissur, Kerala</p>
              <p className="text-sm text-rose-500">August 25, 2025 | 7:00pm</p>
              <p className="text-xs text-gray-400 mb-3">Venue: Sri Krishna Temple, Thrissur</p>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              <button className="bg-rose-100 text-rose-700 font-medium px-4 py-2 rounded hover:bg-rose-200 text-sm">Download Invoice</button>
              <button className="bg-white border border-rose-200 text-rose-700 px-4 py-2 rounded hover:bg-rose-100 text-sm">Contact Artist</button>
            </div>
          </div>

          <div className="bg-white border border-rose-200 rounded-xl shadow p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold bg-yellow-50 text-yellow-700 px-3 py-1 rounded">Pending</span>
                <span className="text-xs text-gray-500">BK-2024-0020</span>
              </div>
              <h3 className="font-bold text-rose-700 text-lg mb-1">Anjali Nair</h3>
              <p className="text-gray-800 mb-1">Mohiniyattam • Ernakulam</p>
              <p className="text-sm text-rose-500">September 12, 2025 | 5:30pm</p>
              <p className="text-xs text-gray-400 mb-3">Venue: Kerala Fine Arts Hall</p>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              <button className="bg-rose-100 text-rose-700 font-medium px-4 py-2 rounded hover:bg-rose-200 text-sm">Cancel</button>
            </div>
          </div>

          <div className="bg-white border border-rose-200 rounded-xl shadow p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1 rounded">Completed</span>
                <span className="text-xs text-gray-500">BK-2024-0009</span>
              </div>
              <h3 className="font-bold text-rose-700 text-lg mb-1">Manoj V</h3>
              <p className="text-gray-800 mb-1">Theyyam • Kannur</p>
              <p className="text-sm text-rose-500">July 3, 2025 | 3:00pm</p>
              <p className="text-xs text-gray-400 mb-3">Venue: Payyannur Bhagavathi Temple</p>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              <button className="bg-white border border-rose-200 text-rose-700 px-4 py-2 rounded hover:bg-rose-100 text-sm">Book Again</button>
              <button className="bg-rose-100 text-rose-700 font-medium px-4 py-2 rounded hover:bg-rose-200 text-sm">Rate Artist</button>
            </div>
          </div>

        </div>
      </main>

      <PageFooter />
    </div>
  );
}

export default MyBooking;
