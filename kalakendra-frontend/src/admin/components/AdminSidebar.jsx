import React from 'react';
import { IoMdHome, IoMdPeople } from "react-icons/io";
import { MdFormatListBulleted, MdSubscriptions, MdLogout } from "react-icons/md";
import { FaUsers, FaBookOpen } from "react-icons/fa";
import { Link, useLocation } from 'react-router-dom';

function AdminSidebar() {
 

  return (
    <aside className="flex flex-col w-64 h-screen bg-rose-900 text-white fixed top-16 left-0 shadow-lg z-40 overflow-y-auto">
      <div className="flex flex-col items-center py-6 border-b border-white/20">
        <img
          src="/images/white.png" 
          alt="KalaKendra Admin"
          className="w-20 h-20 rounded-full shadow-lg mb-2"
        />
        <h2 className="text-xl font-bold">Admin Panel</h2>
      </div>

      <nav className="flex flex-col flex-grow mt-6">
        <Link 
          to="/admin-home" 
          className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <IoMdHome size={22} />
          Dashboard
        </Link>
        <Link 
          to="/admin-artists" 
          className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <FaBookOpen size={20} />
          Artists / Users
        </Link>
        <Link 
          to="/admin-booking" 
          className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <MdFormatListBulleted size={22} />
          Bookings
        </Link>
        {/* <Link 
          to="/admin-subscription" 
          className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <MdSubscriptions size={22} />
          Subscriptions
        </Link> */}
       
        <Link 
          to="/admin-settings" 
          className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <FaUsers size={20} />
          Settings
        </Link>
      </nav>

      <div className="mt-auto mb-6 px-6">
        <Link 
          to="/login" 
          className="flex items-center gap-3 text-lg font-semibold py-2 px-4 rounded-lg bg-white text-[#d62e61] hover:bg-pink-300 transition duration-300 cursor-pointer"
        >
          <MdLogout size={22} />
          Logout
        </Link>
      </div>
    </aside>
  );
}

export default AdminSidebar;
