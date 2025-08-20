import React from 'react';
import AdminHeader from '../components/Header';
import PageFooter from '../../components/PageFooter';
import { Button } from 'flowbite-react';

function Plan() {
  return (
    <div className="min-h-screen flex flex-col bg-rose-50">
     
      <AdminHeader />

      <main className="flex-grow mt-15 max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold text-center text-rose-800 mb-12">
          Choose Your Subscription Plan
        </h1>

        <div className="grid gap-10 md:grid-cols-3">
     
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Free Plan</h2>
            <p className="text-3xl font-extrabold text-rose-800 mb-2">
              ₹0
              <span className="text-base font-normal text-gray-500"> / per month</span>
            </p>
            <ul className="mb-6 list-disc list-inside space-y-2 text-gray-700 flex-grow">
              <li>Up to 3 bookings per month</li>
              <li>Browse & review artists</li>
              <li>Basic support</li>
              <li>No chat access</li>
            </ul>
            <Button className="mt-auto bg-rose-800 text-white rounded-full py-3 font-semibold hover:bg-rose-900 transition">
              Get Started
            </Button>
          </div>

         
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Premium Plan</h2>
            <p className="text-3xl font-extrabold text-rose-800 mb-2">
              ₹499
              <span className="text-base font-normal text-gray-500"> / per month</span>
            </p>
            <ul className="mb-6 list-disc list-inside space-y-2 text-gray-700 flex-grow">
              <li>Unlimited bookings</li>
              <li>Chat with artists</li>
              <li>Dashboard analytics</li>
              <li>Data export (PDF/CSV)</li>
            </ul>
            <Button className="mt-auto bg-rose-800 text-white rounded-full py-3 font-semibold hover:bg-rose-900 transition">
              Subscribe Now
            </Button>
          </div>

          
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Pro Plan</h2>
            <p className="text-3xl font-extrabold text-rose-800 mb-2">
              ₹899
              <span className="text-base font-normal text-gray-500"> / per month</span>
            </p>
            <ul className="mb-6 list-disc list-inside space-y-2 text-gray-700 flex-grow">
              <li>All Premium features</li>
              <li>Priority support</li>
              <li>Homepage artist spotlight</li>
              <li>Personalized onboarding</li>
            </ul>
            <Button className="mt-auto bg-rose-800 text-white rounded-full py-3 font-semibold hover:bg-rose-900 transition">
              Subscribe Now
            </Button>
          </div>
        </div>
      </main>

      <PageFooter />
    </div>
  );
}

export default Plan;
