import React from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';

function AdminBookings() {
  return (
    <div className="min-h-screen bg-rose-50">
     
      <AdminHeader />

      <div className="flex pt-16"> 
       
        <AdminSidebar />

       
        <main className="flex-grow p-8 ml-64 min-h-screen">
          <h1 className='text-4xl font-extrabold text-center mb-8 text-[#d62e61]'>
            Manage Bookings
          </h1>

          <div className="flex flex-wrap gap-6 items-center justify-center max-w-3xl mx-auto mb-10">
            <label
              htmlFor="statusFilter"
              className="mr-2 text-[#d62e61] font-semibold"
            >
              Filter by Status:
            </label>
            <select
              id="statusFilter"
              name="statusFilter"
              className="w-44 rounded border border-[#d62e61] p-2 cursor-pointer"
              defaultValue="All"
            >
              <option>All</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Rejected</option>
              <option>Completed</option>
            </select>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
           
            <div className="p-6 bg-white border border-[#d62e61]/20 rounded shadow-md">
              <div className="flex items-center mb-3">
                <span className="font-bold text-[#d62e61] text-lg mr-4">BK001</span>
                <span className="px-2 py-1 text-xs rounded bg-green-200 text-green-800">
                  Confirmed
                </span>
              </div>
              <p>
                <strong className="text-[#d62e61]">Artist:</strong> Kalamandalam Gopi{' '}
                <span className="text-xs text-gray-500">(Kathakali)</span>
              </p>
              <p>
                <strong className="text-[#d62e61]">Organizer:</strong> Temple Committee - Guruvayur
              </p>
              <p>
                <strong className="text-[#d62e61]">Date:</strong> 2024-08-19
              </p>
              <p>
                <strong className="text-[#d62e61]">Location:</strong> Thrissur, Kerala
              </p>
              <p>
                <strong className="text-[#d62e61]">Amount:</strong> ₹12,000
              </p>
            </div>

            
            <div className="p-6 bg-white border border-[#d62e61]/20 rounded shadow-md">
              <div className="flex items-center mb-3">
                <span className="font-bold text-[#d62e61] text-lg mr-4">BK002</span>
                <span className="px-2 py-1 text-xs rounded bg-yellow-200 text-yellow-700">
                  Pending
                </span>
              </div>
              <p>
                <strong className="text-[#d62e61]">Artist:</strong> Manoj V{' '}
                <span className="text-xs text-gray-500">(Theyyam)</span>
              </p>
              <p>
                <strong className="text-[#d62e61]">Organizer:</strong> Kerala Tourism Board
              </p>
              <p>
                <strong className="text-[#d62e61]">Date:</strong> 2024-09-09
              </p>
              <p>
                <strong className="text-[#d62e61]">Location:</strong> Kannur, Kerala
              </p>
              <p>
                <strong className="text-[#d62e61]">Amount:</strong> ₹8,500
              </p>
             
              <div className="flex gap-4 mt-4">
                <button className="bg-green-600 px-4 py-2 rounded text-white font-semibold hover:bg-green-700 text-sm cursor-pointer">
                  Approve
                </button>
                <button className="bg-red-600 px-4 py-2 rounded text-white font-semibold hover:bg-red-700 text-sm cursor-pointer">
                  Reject
                </button>
              </div>
            </div>

           
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminBookings;
