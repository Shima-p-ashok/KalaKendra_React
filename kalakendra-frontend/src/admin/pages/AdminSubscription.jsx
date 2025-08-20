import React from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import { Label, TextInput, Textarea, Button } from 'flowbite-react';

function AdminSubscription() {
  return (
    <div className="min-h-screen bg-rose-50">
      <AdminHeader />

      <div className="flex">
        <AdminSidebar />

        <main className="flex-grow p-8 ml-64 min-h-screen">
          <h1 className="text-4xl font-extrabold text-center mb-8 text-rose-800">
            Subscription Plans
          </h1>

          
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Current Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             
              <div className="border border-rose-200 bg-white rounded-xl shadow p-6 flex flex-col items-center">
                <h3 className="text-xl font-bold text-rose-700 mb-2">Free Plan</h3>
                <p className="text-gray-800 mb-2 text-center">Limit: 3 bookings/month</p>
                <p className="text-rose-800 font-bold mb-1">₹0 / month</p>
                <ul className="text-gray-600 text-sm mb-4">
                  <li>✓ Basic organizer features</li>
                  <li>✓ Browse & review artists</li>
                  <li>✗ Chat with performers</li>
                  <li>✗ Advanced analytics</li>
                </ul>
                <button className="px-3 py-1 rounded bg-rose-100 text-rose-700 font-semibold hover:bg-rose-200 transition">
                  Edit
                </button>
              </div>
              <div className="border border-rose-200 bg-white rounded-xl shadow p-6 flex flex-col items-center">
                <h3 className="text-xl font-bold text-rose-700 mb-2">Premium</h3>
                <p className="text-gray-800 mb-2 text-center">Unlimited bookings</p>
                <p className="text-rose-800 font-bold mb-1">₹499 / month</p>
                <ul className="text-gray-600 text-sm mb-4">
                  <li>✓ All basic features</li>
                  <li>✓ Artist chat & direct messaging</li>
                  <li>✓ Data export (PDF/CSV)</li>
                  <li>✓ Dashboard analytics</li>
                </ul>
                <button className="px-3 py-1 rounded bg-rose-100 text-rose-700 font-semibold hover:bg-rose-200 transition">
                  Edit
                </button>
              </div>
              <div className="border border-rose-200 bg-white rounded-xl shadow p-6 flex flex-col items-center">
                <h3 className="text-xl font-bold text-rose-700 mb-2">Pro</h3>
                <p className="text-gray-800 mb-2 text-center">Unlimited + Priority Support</p>
                <p className="text-rose-800 font-bold mb-1">₹899 / month</p>
                <ul className="text-gray-600 text-sm mb-4">
                  <li>✓ All premium features</li>
                  <li>✓ 24x7 support / onboarding</li>
                  <li>✓ Spotlight on homepage</li>
                </ul>
                <button className="px-3 py-1 rounded bg-rose-100 text-rose-700 font-semibold hover:bg-rose-200 transition">
                  Edit
                </button>
              </div>
            </div>
          </section>

         
          <section className="max-w-2xl mx-auto bg-gradient-to-b from-rose-100 to-rose-200 rounded-xl shadow-lg p-8 text-rose-800">
            <h2 className="text-2xl font-bold  text-center mb-6">Add New Subscription Plan</h2>
            <form className="space-y-6">
              <div>
                <Label htmlFor="planName" className="mb-2 block font-semibold text-rose-800">
                  Plan Name
                </Label>
                <TextInput
                  id="planName"
                  type="text"
                  placeholder="Eg: Platinum"
                  required
                  className="text-black"
                />
              </div>

              <div>
                <Label htmlFor="price" className="mb-2 block font-semibold text-rose-800">
                  Price (₹)
                </Label>
                <TextInput
                  id="price"
                  type="number"
                  placeholder="Eg: 999"
                  min="0"
                  required
                  className="text-black"
                />
              </div>

              <div>
                <Label htmlFor="features" className="mb-2 block font-semibold text-rose-800">
                  Features (comma separated)
                </Label>
                <Textarea
                  id="features"
                  placeholder="Eg: Unlimited bookings, Spotlight listing, Advanced analytics"
                  rows={2}
                  className="text-black"
                />
              </div>

              <div>
                <Label htmlFor="duration" className="mb-2 block font-semibold text-rose-800">
                  Duration
                </Label>
                <TextInput
                  id="duration"
                  type="text"
                  placeholder="Eg: Monthly, Yearly"
                  required
                  className="text-black"
                />
              </div>

              <div className="flex justify-center pt-4">
                <Button type="submit" className="bg-white text-rose-700 font-semibold px-8 py-2 rounded hover:bg-rose-100 transition">
                  Add Plan
                </Button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminSubscription;
