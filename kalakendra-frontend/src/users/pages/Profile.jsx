import React from 'react';
import Header from '../components/Header';
import PageFooter from '../../components/PageFooter';
import { Card } from 'flowbite-react';
import { FaCheckCircle } from 'react-icons/fa';
import EditProfile from '../components/EditProfile';

function Profile() {
  return (
    <div className="min-h-screen bg-rose-50">
      <Header />

      <div className="bg-white mt-45 pt-32 pb-16 rounded-t-3xl relative">
        <div className="absolute -top-24 left-24">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img
              src="https://static.vecteezy.com/system/resources/previews/005/129/844/non_2x/profile-user-icon-isolated-on-white-background-eps10-free-vector.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 px-6 md:px-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="flex items-center gap-2 mt-2 md:mt-0 ml-52 md:ml-0">
              <h1 className="text-2xl font-serif font-semibold text-gray-900">
                Shima
              </h1>
              <FaCheckCircle className="text-blue-500 text-xl" />
            </div>
            <EditProfile />
          </div>

          <p className="mt-8 text-lg text-gray-800 max-w-6xl font-serif leading-relaxed">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum
            dignissimos nam voluptas, architecto totam voluptatem qui
            consequatur explicabo asperiores illum dolorem non sequi ipsam vero!
            Dolore cum aliquid amet recusandae? Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Esse culpa ratione a voluptates natus
            magni eius consequuntur velit sint commodi ipsum fuga nulla,
            dignissimos officiis aut cum quos dolore alias.
          </p>
        </div>
      </div>

      <section className="py-20 px-4 md:px-16 bg-white">
        <h2 className="text-3xl font-bold text-center text-[#d62e61] mb-10">My Bookings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="max-w-sm bg-white border border-[#d62e61]/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded font-medium">Confirmed</span>
              <span className="text-xs text-gray-500">BK-2025-0012</span>
            </div>
            <h5 className="text-lg font-bold text-[#d62e61] text-center">Kalamandalam Gopi</h5>
            <p className="text-center text-rose-800">Kathakali • Thrissur</p>
            <p className="text-sm text-rose-500 text-center">Aug 30, 2025 | 7:00pm</p>
            <p className="text-xs text-gray-500 text-center">Venue: Krishna Temple</p>
            <div className="flex justify-center gap-3 mt-3">
              <button className="bg-rose-100 text-rose-700 px-4 py-2 text-sm rounded hover:bg-rose-200">Download</button>
              <button className="border border-rose-200 text-rose-700 px-4 py-2 text-sm rounded hover:bg-rose-100">Contact</button>
            </div>
          </Card>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}

export default Profile;
