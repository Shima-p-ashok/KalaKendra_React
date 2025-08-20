import React from 'react';
import ArtistHeader from '../components/ArtistHeader';
import ArtistSidebar from '../components/ArtistSidebar';
import { Card, Button } from 'flowbite-react';
import { FaStar } from 'react-icons/fa';

function Review() {


  return (
   <div className="min-h-screen bg-rose-50">
  <ArtistHeader />
  <ArtistSidebar />

  <main className="ml-64 p-8 pt-20 max-w-4xl mx-auto">
    <h1 className="text-3xl font-bold text-rose-800 mb-8 text-center">Reviews & Ratings</h1>

    <div className="space-y-6">
     
      <div className="bg-white border border-rose-300 shadow-md p-6 rounded">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-rose-800">Priya Singh</h3>
          <div className="flex items-center text-yellow-400">
            
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <span className="ml-2 text-gray-600">5.0</span>
          </div>
        </div>
        <p className="text-gray-700 mb-2">Amazing performance! Highly recommended.</p>
        <p className="text-gray-400 text-sm mb-4">2023-08-01</p>
        <div className="bg-rose-100 px-4 py-2 rounded text-rose-800">
          <strong>Your reply:</strong> Thank you so much, Priya!
        </div>
      </div>

     
      <div className="bg-white border border-rose-300 shadow-md p-6 rounded">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-rose-800">Arun Kumar</h3>
          <div className="flex items-center text-yellow-400">
            
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            
            <svg className="w-5 h-5 text-gray-300" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15l-5.878 3.09L5.482 12 1 7.91l6.06-.545L10 2l2.94 5.365 6.06.545L14.518 12l1.36 6.09z" />
            </svg>
            <span className="ml-2 text-gray-600">4.0</span>
          </div>
        </div>
        <p className="text-gray-700 mb-2">Great artist, punctual and professional.</p>
        <p className="text-gray-400 text-sm mb-4">2023-07-15</p>
        <button className="px-3 py-1 text-sm border border-rose-800 text-rose-800 rounded hover:bg-rose-100">
          Reply
        </button>
      </div>
    </div>
  </main>
</div>

  );
}

export default Review;
