import React from 'react';
import ArtistHeader from '../components/ArtistHeader';
import ArtistSidebar from '../components/ArtistSidebar';

function Portfolio() {
  return (
    <div className="min-h-screen bg-rose-50">
      <ArtistHeader />
      <ArtistSidebar />

      <main className="ml-64 p-8 pt-20 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-rose-800 mb-8 text-center">
          My Portfolio
        </h1>

        <div className="flex justify-end mb-6">
          <button className="bg-rose-800 text-white font-semibold px-6 py-2 rounded hover:bg-rose-900 transition">
            Add New Item
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Portfolio Item */}
          <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
            <img
              src="https://www.prokerala.com/news/photos/imgs/1200/shobana-at-kathak-concert-to-pay-tribute-to-2002.jpg"
              alt="Classical Dance"
              className="rounded-lg mb-4 h-48 w-full object-cover"
            />
            <h3 className="text-xl font-semibold text-rose-800">Classical Dance</h3>
            <div className="mt-4 flex gap-4">
              <button className="px-3 py-1 border border-rose-600 text-rose-600 rounded hover:bg-rose-100 transition text-sm">
                Edit
              </button>
              <button className="px-3 py-1 border border-red-600 text-red-600 rounded hover:bg-red-100 transition text-sm">
                Delete
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
            <img
              src="https://assets.thehansindia.com/h-upload/2020/02/24/790738-shobana.jpg"
              alt="Folk Music Performance"
              className="rounded-lg mb-4 h-48 w-full object-cover"
            />
            <h3 className="text-xl font-semibold text-rose-800">Folk Music Performance</h3>
            <div className="mt-4 flex gap-4">
              <button className="px-3 py-1 border border-rose-600 text-rose-600 rounded hover:bg-rose-100 transition text-sm">
                Edit
              </button>
              <button className="px-3 py-1 border border-red-600 text-red-600 rounded hover:bg-red-100 transition text-sm">
                Delete
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.4c4lbo5DiimkaawvJ1F2FAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Award Ceremony"
              className="rounded-lg mb-4 h-48 w-full object-cover"
            />
            <h3 className="text-xl font-semibold text-rose-800">Award Ceremony</h3>
            <div className="mt-4 flex gap-4">
              <button className="px-3 py-1 border border-rose-600 text-rose-600 rounded hover:bg-rose-100 transition text-sm">
                Edit
              </button>
              <button className="px-3 py-1 border border-red-600 text-red-600 rounded hover:bg-red-100 transition text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Portfolio;
