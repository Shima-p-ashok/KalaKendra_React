import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaClipboardList, FaImages, FaCalendarAlt, FaComments, FaStar, FaUser, FaSignOutAlt } from 'react-icons/fa';

function ArtistSidebar() {

  return (
    <aside className="flex flex-col w-64 h-screen bg-rose-900 text-white fixed top-16 left-0 shadow-lg z-40 overflow-y-auto">
  <div className="flex flex-col items-center py-6 border-b border-white/20">
    <img
      src="https://1.bp.blogspot.com/-f6UKdB4CCVc/TgHvJy9Om0I/AAAAAAAAD6s/XWVWtkS8qak/s1600/Shobhana-707252.jpg" 
      alt="Artist"
      className="w-20 h-20 rounded-full shadow-lg mb-2"
    />
    <h2 className="text-xl font-bold">Shobhana</h2>
  </div>

  <nav className="flex flex-col flex-grow mt-6" aria-label="Artist navigation">
    <a href="/artist-home" className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium bg-white text-rose-700 font-bold shadow-md" aria-current="page">
      
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12l2-2 4 4 8-8 2 2-10 10L3 12z"/></svg>
      Dashboard
    </a>


    <a href="/artist-portfolio" className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer">
      
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16v18H4z"/></svg>
      Portfolio
    </a>


    <a href="/artist-review" className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer">
      
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27L18.18 21 15.54 13.97 22 10.24l-7-0.61L12 3 9 9.61l-7 0.61 6.46 3.73L5.82 21z"/></svg>
      Reviews
    </a>

    <a href="/artist-profile" className="flex items-center py-3 px-6 mx-3 my-1 rounded-lg gap-3 text-lg font-medium hover:bg-white/20 hover:text-white cursor-pointer">
     
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M5.5 21 a7 7 0 0 1 13 0"/></svg>
      Profile
    </a>
  </nav>

  <div className="mt-auto mb-6 px-6">
    <a href="/login" className="flex items-center gap-3 text-lg font-semibold py-2 px-4 rounded-lg bg-white text-rose-700 hover:bg-rose-300 transition cursor-pointer">
    
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 17l5-5-5-5M21 12H9"/></svg>
      Logout
    </a>
  </div>
</aside>

  );
}

export default ArtistSidebar;
