import React, { useState } from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import { Card } from "flowbite-react";

function AdminArtists() {
  const [artistTab, setArtistTab] = useState(true);
  const [userTab, setUserTab] = useState(false);

  return (
    <div>
      <AdminHeader />
      <div className="flex">
        <AdminSidebar />

        
        <div className="flex-grow bg-rose-50 min-h-screen p-8">
          <h1 className='text-4xl font-extrabold text-center mt-6 text-[#d62e61]'>Artists & Users</h1>
          
         
          <div className="flex justify-center mt-8">
            <button
              className={
                artistTab
                  ? "border-t-2 border-l-2 border-r-2 border-b-0 rounded-t px-8 py-2 mx-2 bg-white text-[#d62e61] font-semibold"
                  : "border-b-2 border-l-2 border-r-2 border-t-0 rounded-b px-8 py-2 mx-2 bg-rose-100 text-[#d62e61] shadow"
              }
              onClick={() => { setArtistTab(true); setUserTab(false); }}
            >
              Artist List
            </button>
            <button
              className={
                userTab
                  ? "border-t-2 border-l-2 border-r-2 border-b-0 rounded-t px-8 py-2 mx-2 bg-white text-[#d62e61] font-semibold"
                  : "border-b-2 border-l-2 border-r-2 border-t-0 rounded-b px-8 py-2 mx-2 bg-rose-100 text-[#d62e61] shadow"
              }
              onClick={() => { setArtistTab(false); setUserTab(true); }}
            >
              User List
            </button>
          </div>

          
          {artistTab && (
            <div className="flex flex-wrap gap-6 justify-center mt-10">
              
              <Card className="max-w-xs bg-white border border-[#d62e61]/20">
                <img
                  src="https://kerala.me/wp-content/uploads/2015/11/Mohiniyattam.jpg"
                  alt="Artist"
                  className="h-48 w-full object-cover rounded"
                />
                <h5 className="text-xl font-bold text-[#d62e61] text-center mt-2">Anjali Nair</h5>
                <p className="text-md text-center text-rose-900">Mohiniyattam • Thrissur, Kerala</p>
                <p className="text-center text-gray-700">Joined: 2023</p>
                <p className="text-center text-yellow-500 font-semibold">★ 4.8 / 5</p>
              </Card>
              <Card className="max-w-xs bg-white border border-[#d62e61]/20">
                <img
                  src="https://tse2.mm.bing.net/th/id/OIP.WAO8hAO3eON1xiq8IUXA4gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Artist"
                  className="h-48 w-full object-cover rounded"
                />
                <h5 className="text-xl font-bold text-[#d62e61] text-center mt-2">Manoj V</h5>
                <p className="text-md text-center text-rose-900">Theyyam • Kannur</p>
                <p className="text-center text-gray-700">Joined: 2022</p>
                <p className="text-center text-yellow-500 font-semibold">★ 4.9 / 5</p>
              </Card>
             
            </div>
          )}

          {userTab && (
            <div className="flex flex-wrap gap-6 justify-center mt-10">
             
              <Card className="max-w-xs bg-white border border-[#d62e61]/20">
                <img
                  src="https://static.vecteezy.com/system/resources/previews/019/879/186/large_2x/user-icon-on-transparent-background-free-png.png"
                  alt="User"
                  className="h-36 w-36 object-cover rounded-full mx-auto mt-4"
                />
                <h5 className="text-xl font-bold text-[#d62e61] text-center mt-2">ID: 0012</h5>
                <h5 className="text-md text-[#6E0D25] text-center">Name: Priya Singh</h5>
                <p className="text-center text-rose-900">Email: priyasingh@gmail.com</p>
                <p className="text-center text-gray-800">Organizer</p>
              </Card>
              <Card className="max-w-xs bg-white border border-[#d62e61]/20">
                <img
                  src="https://static.vecteezy.com/system/resources/previews/019/879/186/large_2x/user-icon-on-transparent-background-free-png.png"
                  alt="User"
                  className="h-36 w-36 object-cover rounded-full mx-auto mt-4"
                />
                <h5 className="text-xl font-bold text-[#d62e61] text-center mt-2">ID: 0015</h5>
                <h5 className="text-md text-[#6E0D25] text-center">Name: Arun Kumar</h5>
                <p className="text-center text-rose-900">Email: arunk@email.com</p>
                <p className="text-center text-gray-800">Organizer</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminArtists;
