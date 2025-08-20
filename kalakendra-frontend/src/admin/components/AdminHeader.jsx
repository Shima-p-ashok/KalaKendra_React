import React from 'react';
import { Button, Navbar, NavbarBrand, NavbarToggle, NavbarCollapse } from "flowbite-react";
import { Link } from 'react-router-dom';
import { RiLogoutCircleLine } from "react-icons/ri";

function AdminHeader() {
  return (
    <header>
      <Navbar fluid rounded className="!bg-rose-800 fixed top-0 left-0 right-0 z-50 shadow-md">
        <NavbarBrand as={Link} to="/">
          <img
            src="/images/white.png" 
            className="mr-3 h-10 sm:h-12"
            alt="KalaKendra Logo"
          />
          <span className="self-center whitespace-nowrap text-white font-extrabold text-xl">
            KalaKendra Admin
          </span>
        </NavbarBrand>
        
        <div className="flex md:order-2 space-x-3">
          <Link to="/login">
            <Button color="light" className="text-[#d62e61] font-semibold flex items-center gap-1">
              Logout <RiLogoutCircleLine className="text-2xl" />
            </Button>
          </Link>
          <NavbarToggle />
        </div>

      
      </Navbar>
      <marquee behavior="left" direction="" className="mt-15 bg-pink-100 p-2 ">Welcome, Admin! Manage artists, bookings, subscriptions & more.</marquee>
    </header>
  );
}

export default AdminHeader;
