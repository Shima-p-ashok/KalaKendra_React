import React from 'react';
import { Button } from 'flowbite-react';
import { Link } from 'react-router-dom';
import { RiLogoutCircleLine } from 'react-icons/ri';

function ArtistHeader() {
  return (
    <header>
      <nav className="bg-rose-800 fixed top-0 left-0 right-0 z-50 shadow-md py-3 px-5 flex justify-between items-center">
       
        <Link to="/artist/dashboard" className="flex items-center">
          <img
            src="/images/white.png" 
            alt="KalaKendra Logo"
            className="h-10 w-auto mr-3"
          />
          <span className="text-white font-extrabold text-xl">KalaKendra Artist</span>
        </Link>

        <Link to="/login">
          <Button color="light" className="text-rose-800 font-semibold flex items-center gap-1">
            Logout <RiLogoutCircleLine className="text-2xl" />
          </Button>
        </Link>
      </nav>

     
      <div className="h-16" />
    </header>
  );
}

export default ArtistHeader;
