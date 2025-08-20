import React from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';

function AdminHome() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />

      <div className="pt-20 flex">
        <AdminSidebar />

        <main className="flex-grow p-8 ml-64" role="main" aria-label="Admin dashboard main content">
          <h1 className="text-3xl font-bold mb-10 text-rose-800">Dashboard Overview</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-pink-700 text-white rounded-xl shadow-lg p-8 flex flex-col justify-center items-center">
              <p className="text-lg font-medium">Total Artists</p>
              <p className="mt-2 text-3xl font-extrabold">250+</p>
            </div>

            <div className="bg-yellow-500 text-white rounded-xl shadow-lg p-8 flex flex-col justify-center items-center">
              <p className="text-lg font-medium">Total Bookings</p>
              <p className="mt-2 text-3xl font-extrabold">1,500+</p>
            </div>

            <div className="bg-red-600 text-white rounded-xl shadow-lg p-8 flex flex-col justify-center items-center">
              <p className="text-lg font-medium">Active Organizers</p>
              <p className="mt-2 text-3xl font-extrabold">400+</p>
            </div>

            {/* <div className="bg-purple-600 text-white rounded-xl shadow-lg p-8 flex flex-col justify-center items-center">
              <p className="text-lg font-medium">Active Subscriptions</p>
              <p className="mt-2 text-3xl font-extrabold">120+</p>
            </div> */}

            <div className="bg-green-600 text-white rounded-xl shadow-lg p-8 flex flex-col justify-center items-center">
              <p className="text-lg font-medium">Revenue This Month</p>
              <p className="mt-2 text-3xl font-extrabold">₹1,20,000</p>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

export default AdminHome;
