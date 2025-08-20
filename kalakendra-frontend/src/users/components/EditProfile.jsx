import React, { useState } from "react";
import { Drawer, DrawerHeader, DrawerItems, Button } from "flowbite-react";
import { MdEditNote } from "react-icons/md";
import { FaPen } from "react-icons/fa";

function EditProfile() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
     
      <div className="flex justify-end px-8 mt-4">
        <Button onClick={() => setIsOpen(true)} className="!bg-[#d62e61] hover:!bg-[#bf2455]">
          <MdEditNote className="text-xl mr-2" />
          Edit Profile
        </Button>
      </div>

      
      <Drawer open={isOpen} onClose={() => setIsOpen(false)} position="right">
        <div className="bg-white text-black min-h-full px-6 py-4">
          <DrawerHeader title="Edit Profile" />

          <DrawerItems>
            <div className="flex flex-col items-center gap-4">

              
              <div className="relative mt-4">
                <img
                  src="https://via.placeholder.com/150"
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border"
                />
                <button className="absolute bottom-1 right-1 bg-[#d62e61] p-2 rounded-full hover:bg-[#bf2455]">
                  <FaPen className="text-white text-sm" />
                </button>
              </div>

             
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black bg-white focus:ring-2 focus:ring-[#d62e61]"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black bg-white focus:ring-2 focus:ring-[#d62e61]"
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black bg-white focus:ring-2 focus:ring-[#d62e61]"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black bg-white focus:ring-2 focus:ring-[#d62e61]"
              />

              
              <textarea
                placeholder="About You"
                rows={3}
                className="w-full border border-gray-300 rounded px-4 py-2 text-black bg-white focus:ring-2 focus:ring-[#d62e61]"
              ></textarea>

             
              <div className="flex gap-4 mt-6">
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">Reset</button>
                <button className="bg-[#d62e61] text-white px-4 py-2 rounded hover:bg-[#bf2455]">Update</button>
              </div>
            </div>
          </DrawerItems>
        </div>
      </Drawer>
    </>
  );
}

export default EditProfile;
