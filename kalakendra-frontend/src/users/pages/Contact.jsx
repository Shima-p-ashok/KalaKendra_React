import React, { useState } from 'react';
import Header from '../components/Header';
import PageFooter from '../../components/PageFooter';
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Button, Drawer, DrawerHeader, DrawerItems, Label, Textarea, TextInput } from "flowbite-react";
import { HiEnvelope } from "react-icons/hi2";

function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);

  return (
    <div>
      <Header />

     
      <div className="text-center mt-25 px-4">
        <h1 className="text-4xl font-bold text-rose-800 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-4">
          At KalaKendra, we value our community and believe in fostering strong connections with artists, organizers, and enthusiasts alike.
        </p>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-4">
          Whether you have inquiries regarding bookings, want to share your ideas, or need support, our team is dedicated to providing prompt and helpful assistance.
        </p>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Reach out to us anytime — your voice helps us grow and continuously improve the KalaKendra experience for everyone involved.
        </p>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-6 md:px-20 text-center">
        <div>
          <FaLocationDot className="text-4xl text-rose-800 mb-2 mx-auto" />
          <h3 className="font-semibold text-xl mb-1">Our Location</h3>
          <p className="text-gray-600">123, Main Street, Kochi, Kerala, India</p>
        </div>

        <div>
          <FaPhoneAlt className="text-3xl text-rose-800 mb-2 mx-auto" />
          <h3 className="font-semibold text-xl mb-1">Phone</h3>
          <p className="text-gray-600">+91 9123456789</p>
        </div>

        <div>
          <MdEmail className="text-4xl text-rose-800 mb-2 mx-auto" />
          <h3 className="font-semibold text-xl mb-1">Email</h3>
          <p className="text-gray-600">info@kalakendra.com</p>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-6 md:px-20 my-20">

        <div>
          <h2 className="text-2xl font-semibold mb-6 text-rose-800 text-center">Message Us</h2>
          
        
          <div className="flex justify-center mb-6">
            <Button 
              className="!bg-rose-800 px-8 py-3"
              onClick={() => setIsOpen(true)}
            >
              Contact Form
            </Button>
          </div>

          <Drawer open={isOpen} onClose={handleClose} className="!bg-rose-50 mt-20">
            <DrawerHeader title="CONTACT US" titleIcon={HiEnvelope} />
            <DrawerItems>
              <form className="space-y-6">
                <div>
                  <Label htmlFor="email" className="mb-1 block text-rose-600">Your Email</Label>
                  <TextInput id="email" name="email" placeholder="name@example.com" type="email" required />
                </div>
                <div>
                  <Label htmlFor="subject" className="mb-1 block text-rose-600">Subject</Label>
                  <TextInput id="subject" name="subject" placeholder="Let us know how we can help you" required />
                </div>
                <div>
                  <Label htmlFor="message" className="mb-1 block text-rose-600">Your Message</Label>
                  <Textarea id="message" name="message" placeholder="Your message..." rows={4} required />
                </div>
                <Button type="submit" className="w-full !bg-rose-800 hover:!bg-rose-700 transition">
                  Send Message
                </Button>
              </form>
              <div className="mt-6 text-sm text-center">
                <p>
                  <a href="mailto:info@kalakendra.com" className="hover:underline text-rose-600">
                    info@kalakendra.com
                  </a>
                </p>
                <p>
                  <a href="tel:+919123456789" className="hover:underline text-rose-600">
                    +91 9123456789
                  </a>
                </p>
              </div>
            </DrawerItems>
          </Drawer>
        </div>

        
        <div className="rounded-xl overflow-hidden shadow-md h-[400px] w-full">
          <iframe
            title="Kalakendra Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.78609839798!2d76.22589078994696!3d9.97086449502177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d08f976f3a9%3A0xe9cdb444f06ed454!2sErnakulam%2C%20Kerala!5e0!3m2!1sen!2sin!4v1751019666396!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}

export default Contact;
