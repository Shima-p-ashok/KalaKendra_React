import React, { useState, useEffect } from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import { Label, TextInput, Button } from 'flowbite-react';
import { HiMail, HiLockClosed } from 'react-icons/hi';
import { ToastContainer, toast } from 'react-toastify';
import { getAdminDetailsAPI, updateAdminAPI } from '../../services/allAPI';

function AdminSettings() {
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    email: "",
    password: "",
    cpassword: "",
    profile: ""
  });
  const [preview, setPreview] = useState("");
  const [token, setToken] = useState("");

  // Handle file selection and preview
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAdminDetails({ ...adminDetails, profile: file });
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  // Fetch admin details
  const fetchAdminDetails = async (token) => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const result = await getAdminDetailsAPI(reqHeader);
      if (result?.data?.[0]) {
        setAdminDetails({ 
          username: result.data[0].username || "",
          email: result.data[0].email || "",
          password: "",
          cpassword: "",
          profile: result.data[0].profile || ""
        });
        setPreview(result.data[0].profile || "");
      }
    } catch (err) {
      console.error("Error fetching admin details:", err);
    }
  };

  // Update admin details
  const handleUpdate = async (e) => {
    e.preventDefault();
    const { password, cpassword } = adminDetails;

    if (password !== cpassword) {
      toast.warn("Password Mismatch!", { position: "top-center" });
      return;
    }

    const reqBody = new FormData();
    Object.keys(adminDetails).forEach((key) => reqBody.append(key, adminDetails[key]));

    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      await updateAdminAPI(reqBody, reqHeader);
      toast.success("Admin Details Updated!", { position: "top-center" });
      fetchAdminDetails(token);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update admin details.", { position: "top-center" });
    }
  };

  const handleReset = () => {
    setAdminDetails({ username: "", email: "", password: "", cpassword: "", profile: "" });
    setPreview("");
  };

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(JSON.parse(storedToken));
  }, []);

  useEffect(() => {
    if (token) fetchAdminDetails(token);
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <div className="flex">
        <AdminSidebar />

        <main className="flex-grow ps-3 pe-10 ml-65 bg-white rounded-lg shadow-lg max-w-6xl my-8">
          <h1 className="text-3xl font-bold mb-8 text-[#d62e61] text-center">Admin Settings</h1>

          <div className="flex flex-col md:flex-row gap-12">
            {/* Info Section */}
            <section className="flex-1 text-[#6E0D25] space-y-6">
              <p className="text-justify">
                Welcome to the Admin Settings panel of KalaKendra. Update your profile, change password, and manage preferences securely.
              </p>
            </section>

            {/* Form Section */}
            <section className="flex-1 bg-gradient-to-b from-rose-200 to-rose-300 p-8 rounded-lg shadow-md text-white">
              <form className="space-y-6 max-w-md mx-auto" onSubmit={handleUpdate}>
                {/* Profile Picture */}
                <div className="flex justify-center mb-6">
                  <label htmlFor="profilePic" className="rounded-full border-4 border-white shadow-lg overflow-hidden w-40 h-40 block cursor-pointer">
                    <input type="file" id="profilePic" className="hidden" onChange={handleFile} />
                    <img
                      src={preview || "/images/white.png"}
                      alt="Admin Profile"
                      className="w-full h-full object-cover"
                    />
                  </label>
                </div>

                {/* Name */}
                <div>
                  <Label htmlFor="adminName" className="mb-2 block text-rose-800 font-semibold">Name</Label>
                  <TextInput
                    id="adminName"
                    type="text"
                    placeholder="John Doe"
                    value={adminDetails.username}
                    onChange={(e) => setAdminDetails({ ...adminDetails, username: e.target.value })}
                    required
                    className="text-black"
                  />
                </div>

                {/* Password */}
                <div>
                  <Label htmlFor="adminPassword" className="mb-2 block text-rose-800 font-semibold">Change Password</Label>
                  <TextInput
                    id="adminPassword"
                    type="password"
                    placeholder="••••••••"
                    value={adminDetails.password}
                    onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })}
                    icon={HiLockClosed}
                    required
                    className="text-black"
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <Label htmlFor="adminCPassword" className="mb-2 block text-rose-800 font-semibold">Confirm Password</Label>
                  <TextInput
                    id="adminCPassword"
                    type="password"
                    placeholder="••••••••"
                    value={adminDetails.cpassword}
                    onChange={(e) => setAdminDetails({ ...adminDetails, cpassword: e.target.value })}
                    icon={HiLockClosed}
                    required
                    className="text-black"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-between gap-6 pt-6">
                  <Button color="light" className="text-[#d62e61] font-semibold flex-grow" onClick={handleReset}>
                    Reset
                  </Button>
                  <Button type="submit" className="bg-white text-[#d62e61] flex-grow font-semibold hover:bg-gray-100">
                    Update
                  </Button>
                </div>
              </form>
            </section>
          </div>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}

export default AdminSettings;
