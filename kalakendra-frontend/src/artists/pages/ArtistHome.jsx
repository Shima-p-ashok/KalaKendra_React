import React, { useState } from 'react';
import ArtistHeader from '../components/ArtistHeader';
import ArtistSidebar from '../components/ArtistSidebar';
import { Card, Modal, ModalFooter } from "flowbite-react";



function ArtistHome() {
  const [tab, setTab] = useState('bookings');
  const [openModal, setOpenModal] = useState(false);


  return (
    <div className="min-h-screen bg-rose-50">
      <ArtistHeader />

      <div className="flex">
        <ArtistSidebar />

        <div className="flex-grow min-h-screen p-8 pt-20 ml-64">

          <h1 className="text-3xl font-bold text-rose-800 mb-6 text-center">
            Welcome, Artist!
          </h1>
          <p className="text-center text-lg text-gray-700 mb-14">
            Manage your bookings, showcase your talent, track your performance, and connect with organizers—all from one place.
          </p>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border border-rose-200 rounded-xl shadow flex flex-col justify-center items-center min-h-32 p-8">
              <span className="text-rose-700 text-3xl font-bold mb-2">5</span>
              <span className="text-gray-700 font-medium text-center">Upcoming Bookings</span>
            </div>
            <div className="bg-white border border-rose-200 rounded-xl shadow flex flex-col justify-center items-center min-h-32 p-8">
              <span className="text-rose-700 text-3xl font-bold mb-2">97</span>
              <span className="text-gray-700 font-medium text-center">Portfolio Views</span>
            </div>
            <div className="bg-white border border-rose-200 rounded-xl shadow flex flex-col justify-center items-center min-h-32 p-8">
              <span className="text-yellow-400 text-3xl font-extrabold mb-2">★ 4.9</span>
              <span className="text-gray-700 font-medium text-center">Average Rating</span>
            </div>
          </div>


          <div className="flex justify-center mt-8">
            <button
              className={tab === 'bookings'
                ? "border-t-2 border-l-2 border-r-2 border-b-0 rounded-t px-8 py-2 mx-2 bg-white text-rose-700 font-semibold"
                : "border-b-2 border-l-2 border-r-2 border-t-0 rounded-b px-8 py-2 mx-2 bg-rose-100 text-rose-700 shadow"}
              onClick={() => setTab('bookings')}
            >
              My Bookings
            </button>
            <button
              className={tab === 'availability'
                ? "border-t-2 border-l-2 border-r-2 border-b-0 rounded-t px-8 py-2 mx-2 bg-white text-rose-700 font-semibold"
                : "border-b-2 border-l-2 border-r-2 border-t-0 rounded-b px-8 py-2 mx-2 bg-rose-100 text-rose-700 shadow"}
              onClick={() => setTab('availability')}
            >
              Availability
            </button>
            <button
              className={tab === 'chat'
                ? "border-t-2 border-l-2 border-r-2 border-b-0 rounded-t px-8 py-2 mx-2 bg-white text-rose-700 font-semibold"
                : "border-b-2 border-l-2 border-r-2 border-t-0 rounded-b px-8 py-2 mx-2 bg-rose-100 text-rose-700 shadow"}
              onClick={() => setTab('chat')}
            >
              Chat
            </button>
          </div>


          {tab === 'bookings' && (
            <div className="flex flex-wrap gap-6 justify-center mt-10">
              <Card className="max-w-xs bg-white border border-rose-700/20">
                <img src="https://kerala.me/wp-content/uploads/2015/11/Mohiniyattam.jpg" alt="Booking" className="h-36 w-full object-cover rounded" />
                <h5 className="text-lg font-bold text-rose-700 text-center mt-2">Kathakali - Temple Festival</h5>
                <p className="text-md text-center text-rose-900">Sri Krishna Temple, Guruvayur</p>
                <p className="text-center text-gray-700">Date: 2025-08-18</p>
                <p className="text-center text-green-600 font-semibold">Confirmed</p>
              </Card>
              <Card className="max-w-xs bg-white border border-rose-700/20">
                <img src="https://i.pinimg.com/originals/98/96/8f/98968fd4cdeeb3302a2791b2e7cb9a02.jpg" alt="Booking" className="h-36 w-full object-cover rounded" />
                <h5 className="text-lg font-bold text-rose-700 text-center mt-2">Mohiniyattam - Wedding</h5>
                <p className="text-md text-center text-rose-900">Holiday Inn, Kochi</p>
                <p className="text-center text-gray-700">Date: 2025-09-02</p>
                <p className="text-center text-yellow-600 font-semibold">Pending</p>
              </Card>

            </div>
          )}

          {tab === 'availability' && (
            <div className="flex justify-center mt-10">
              <div className="max-w-lg w-full bg-white border border-rose-700/20 py-8 px-6 rounded-lg shadow-md relative">
                <h3 className="text-xl font-bold text-rose-700 mb-4 text-center">Set Your Availability</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">August 17, 2025</span>
                    <span className="bg-green-100 text-green-700 font-medium px-3 py-1 rounded">Available</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">August 18, 2025</span>
                    <span className="bg-red-100 text-red-700 font-medium px-3 py-1 rounded">Not Available</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">August 19, 2025</span>
                    <span className="bg-green-100 text-green-700 font-medium px-3 py-1 rounded">Available</span>
                  </div>
                </div>


                <button
                  type="button"
                  className="w-full mt-8 bg-rose-500 text-white py-3 rounded font-semibold hover:bg-rose-600 transition cursor-pointer" onClick={() => setOpenModal(true)}>
                  Update Availability
                </button>
              </div>


              <Modal show={openModal} onClose={() => setOpenModal(false)}>
                <div className="bg-white rounded shadow-lg p-6">
                  <h2 className="text-2xl font-semibold mb-6 text-center">Update Availability</h2>
                  <form className="space-y-6">
                    <div className="relative">
                      <label
                        htmlFor="availabilityDate"
                        className="block mb-1 text-gray-700 font-medium"
                      >
                        Select Date
                      </label>
                      <input
                        type="date"
                        id="availabilityDate"
                        name="availabilityDate"
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-700"
                      />
                    </div>

                    <div className="relative">
                      <label
                        htmlFor="availabilityStatus"
                        className="block mb-1 text-gray-700 font-medium"
                      >
                        Availability Status
                      </label>
                      <select
                        id="availabilityStatus"
                        name="availabilityStatus"
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-700"
                      >
                        <option value="Available">Available</option>
                        <option value="Not Available">Not Available</option>
                      </select>
                    </div>

                    <ModalFooter>
                      <div className="flex justify-end w-full gap-2 mt-4">
                        <button
                          type="reset"
                          onClick={() => setOpenModal(false)}
                          className="bg-rose-500 text-white px-4 py-2 rounded hover:bg-rose-700"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          onClick={() => setOpenModal(false)}
                          className="bg-rose-600 text-white px-4 py-2 rounded hover:bg-rose-800"
                        >
                          Save
                        </button>
                      </div>
                    </ModalFooter>
                  </form>
                </div>
              </Modal>

            </div>
          )}



          {tab === 'chat' && (
            <div className="flex justify-center mt-10">
              <Card className="max-w-2xl w-full bg-white border border-rose-700/20 p-6">
                <h3 className="text-xl font-bold text-rose-700 mb-4">Live Chat With Organizer</h3>
                <div className="h-64 overflow-y-auto bg-rose-50 rounded mb-4 p-3">
                  <div className="mb-3">
                    <div className="text-gray-700 font-semibold">Organizer:</div>
                    <div className="bg-gray-100 inline-block px-4 py-2 rounded">Hi, are you available for our event on August 17?</div>
                  </div>
                  <div className="mb-3 text-right">
                    <div className="text-rose-700 font-semibold">You:</div>
                    <div className="bg-rose-100 inline-block px-4 py-2 rounded">Yes, I am available. Please share event details.</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Type your message..." className="flex-grow border border-rose-300 rounded px-3 py-2" />
                  <button className="px-6 py-2 bg-rose-700 text-white rounded font-bold">Send</button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ArtistHome;
