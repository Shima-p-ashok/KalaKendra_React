import React, { useEffect, useState } from 'react';
import { Button, Dropdown, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle, DropdownItem } from "flowbite-react";
import { IoMdLogIn } from "react-icons/io";
import { Link } from 'react-router-dom';
import { serverURL } from '../../services/serverURL';

function Header() {
  const [token, setToken] = useState("");
  const [userData, setUserData] = useState("");

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const userDetails = JSON.parse(sessionStorage.getItem("existingUser"));

    if (storedToken) {
      setToken(storedToken);
      setUserData(userDetails.profile);
    }
  }, [token]);
  console.log(token);
  

  return (
    <div>
      <Navbar fluid rounded className='!bg-rose-800 fixed top-0 left-0 right-0 z-50 px-5'>
        <NavbarBrand href="/">
          <img
            src="/images/white.png"
            className="mr-3 h-12 sm:h-16"
            alt="Kala Logo"
          />
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-white">KALAKENDRA</span>
            <span className="text-xs tracking-[0.2em] text-white/80">WHERE ART LIVES</span>
          </div>
        </NavbarBrand>

        {/* Login/Profile Section */}
        <div className="flex md:order-2 ml-auto">
          {token ? (
            <Dropdown
              inline
              label={
                <div className="p-[2px] bg-white/20 rounded-full hover:bg-white/30 transition duration-200">
                  <img
                    src={
                      !userData
                        ? "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                        : userData.startsWith("https://lh3.googleusercontent.com")
                        ? userData
                        : `${serverURL}/upload/${userData}`
                    }
                    alt="user icon"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>
              }
            >
              <Link to="/profile">
                <DropdownItem>Profile</DropdownItem>
              </Link>
              <Link to="/login">
                <DropdownItem>Sign out</DropdownItem>
              </Link>
            </Dropdown>
          ) : (
            <Link to="/login">
              <Button className='p-3 text-xl !bg-white text-rose-800 flex items-center'>
                Login <IoMdLogIn className='text-2xl ms-2' />
              </Button>
            </Link>
          )}
          <NavbarToggle />
        </div>

        {/* Navbar Links */}
        <NavbarCollapse className="ps-75 space-x-4">
          <NavbarLink href="/" className='!text-white hover:text-pink-200 hover:underline underline-offset-4 transition-all duration-200' active>
            Home
          </NavbarLink>
          <Link to="/artist" className='text-white hover:text-pink-200 hover:underline underline-offset-4 transition-all duration-200'>Explore Artists</Link>
          <Link to="/mybooking" className='text-white hover:text-pink-200 hover:underline underline-offset-4 transition-all duration-200'>My Bookings</Link>
          <Link to="/about" className='text-white hover:text-pink-200 hover:underline underline-offset-4 transition-all duration-200'>About</Link>
          <Link to="/contact" className='text-white hover:text-pink-200 hover:underline underline-offset-4 transition-all duration-200'>Contact</Link>
        </NavbarCollapse>
      </Navbar>
    </div>
  );
}

export default Header;
