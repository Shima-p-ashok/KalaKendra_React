import React from 'react';
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
  FooterIcon,
} from "flowbite-react";
import { BsFacebook, BsInstagram, BsTwitter, BsYoutube } from "react-icons/bs";

function PageFooter() {
  return (
    <Footer container className="bg-rose-900 text-gray-300 shadow-md">
      <div className="w-full">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
          <div className='w-150'>
            <a href="/" className="flex items-center space-x-3">
              <img
                src="/images/white.png"
                className="h-10"
                alt="KalaKendra Logo"
              />
              <span className="self-center whitespace-nowrap text-xl font-bold text-rose-100">
                KalaKendra
              </span>

            </a>
            <p className='text-justify text-rose-100'>Discover and book India’s most captivating classical and folk performers — from the majestic expressions of Kathakali and the lyrical grace of Mohiniyattam, to the divine energy of Theyyam and the cultural depth of tribal, devotional, and regional traditions.</p>

          </div>

          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
            <div>
              <FooterTitle className="text-rose-100" title="About" />
              <FooterLinkGroup col>
                <FooterLink href="/about" className="text-rose-100">About KalaKendra</FooterLink>
                <FooterLink href="#" className="text-rose-100">Our Mission</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle className="text-rose-100" title="Support" />
              <FooterLinkGroup col>
                <FooterLink href="/contact" className="text-rose-100">Contact</FooterLink>
                <FooterLink href="#" className="text-rose-100">Help Center</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle className="text-rose-100" title="Legal" />
              <FooterLinkGroup col>
                <FooterLink href="#" className="text-rose-100">Privacy Policy</FooterLink>
                <FooterLink href="#" className="text-rose-100">Terms &amp; Conditions</FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <FooterDivider />
        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <FooterCopyright
            href="/"
            by="KalaKendra™"
            year={2025}
            className="text-rose-100"
          />
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon href="#" className="text-rose-100" icon={BsFacebook} />
            <FooterIcon href="#" className="text-rose-100" icon={BsInstagram} />
            <FooterIcon href="#" className="text-rose-100" icon={BsTwitter} />
            <FooterIcon href="#" className="text-rose-100" icon={BsYoutube} />
          </div>
        </div>
      </div>
    </Footer>
  );
}

export default PageFooter;
