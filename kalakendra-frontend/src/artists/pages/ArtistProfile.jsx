import React, { useState, useEffect } from 'react';
import ArtistHeader from '../components/ArtistHeader';
import ArtistSidebar from '../components/ArtistSidebar';
import PageFooter from '../../components/PageFooter';
import { getArtistProfileAPI, updateArtistAPI } from '../../services/allAPI';
import { ToastContainer, toast } from 'react-toastify';
import { Button } from 'flowbite-react';

function ArtistProfile() {
  const [token, setToken] = useState("");
  const [artist, setArtist] = useState({});
  const [preview, setPreview] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // Form fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [artForm, setArtForm] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);

  // Get token from sessionStorage
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(JSON.parse(storedToken));
  }, []);

  // Fetch artist profile
  useEffect(() => {
    if (!token) return;
    getArtistProfileAPI({ Authorization: `Bearer ${token}` })
      .then(res => {
        const data = res.data;
        setArtist(data);
        setUsername(data.username || "");
        setEmail(data.email || "");
        setArtForm(data.artForm || "");
        setLocation(data.location || "");
        setPhone(data.phone || "");
        setBio(data.bio || "");
        setProfile(data.profile || null);
        setPreview(data.profile || "https://static.vecteezy.com/system/resources/previews/024/191/699/large_2x/profile-icon-or-symbol-in-pink-and-white-color-vector.jpg");
      })
      .catch(err => console.error(err));
  }, [token]);

  // Handle profile image upload
  const handleFile = (e) => {
    const file = e.target.files[0];
    setProfile(file);
    setPreview(URL.createObjectURL(file));
  };

  // Reset form to current artist details
  const handleReset = () => {
    setUsername(artist.username || "");
    setEmail(artist.email || "");
    setArtForm(artist.artForm || "");
    setLocation(artist.location || "");
    setPhone(artist.phone || "");
    setBio(artist.bio || "");
    setProfile(artist.profile || null);
    setPreview(artist.profile || "https://static.vecteezy.com/system/resources/previews/024/191/699/large_2x/profile-icon-or-symbol-in-pink-and-white-color-vector.jpg");
  };

  // Save updated profile
  const handleSave = () => {
    setSaving(true);
    const reqBody = new FormData();
    reqBody.append("username", username);
    reqBody.append("email", email);
    reqBody.append("artForm", artForm);
    reqBody.append("location", location);
    reqBody.append("phone", phone);
    reqBody.append("bio", bio);
    if (profile) reqBody.append("profile", profile);

    const reqHeader = { Authorization: `Bearer ${token}` };

    updateArtistAPI(reqBody, reqHeader)
      .then(res => {
        toast.success("Profile updated successfully!",
           { position: "top-center",
             autoClose: 3000 });
             
        setArtist(res.data);
        setOpenModal(false);
      })
      .catch(err => {
        console.error(err);
        toast.error("Failed to update profile.", 
          { position: "top-center", 
            autoClose: 3000 });
      })
      .finally(() => setSaving(false));
  };

  return (
    <div className="min-h-screen bg-rose-50">
      <ArtistHeader />
      <ArtistSidebar />

      <main className="ml-64 p-8 pt-20 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-rose-800 mb-8 text-center">My Profile</h1>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-6">
            <img src={preview} alt="Artist Profile" className="w-48 h-48 rounded-full object-cover shadow-md mx-auto md:mx-0" />
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-semibold text-rose-800">{username}</h2>
              <p className="text-gray-700">{artForm || "Art Form not added"}</p>
              <p className="text-gray-600">{location || "Location not added"}</p>
              <div className="mt-4">
                <p className="text-rose-700">{email}</p>
                {phone && <p className="text-rose-700">{phone}</p>}
              </div>
            </div>
          </div>

          <section className="mt-6">
            <h3 className="text-3xl font-semibold text-rose-700 mb-4 text-center md:text-left">Biography</h3>
            <p className="text-gray-700 text-center md:text-left">{bio || "No biography added yet."}</p>
          </section>

          <div className="mt-8 text-center">
            <Button className='bg-rose-800 hover:bg-rose-900' onClick={() => setOpenModal(true)}>Edit Profile</Button>
          </div>
        </div>
      </main>

      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 bg-pink-200 bg-opacity-500 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4 text-center">Edit Profile</h2>
            <div className="space-y-3">
              <label htmlFor="profile">
                <input type="file" id="profile" style={{ display: 'none' }} onChange={handleFile} />
                <img src={preview} alt="Profile Preview" className="w-32 h-32 rounded-full object-cover cursor-pointer mx-auto" />
              </label>
              <input type="text" placeholder="Name" value={username} onChange={e => setUsername(e.target.value)} className="w-full border rounded px-3 py-2" />
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
              <input type="text" placeholder="Art Form" value={artForm} onChange={e => setArtForm(e.target.value)} className="w-full border rounded px-3 py-2" />
              <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} className="w-full border rounded px-3 py-2" />
              <input type="text" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full border rounded px-3 py-2" />
              <textarea placeholder="Biography" value={bio} onChange={e => setBio(e.target.value)} className="w-full border rounded px-3 py-2" />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button className='bg-rose-100 hover:bg-rose-200 text-black' onClick={() => setOpenModal(false)}>Cancel</Button>
              <Button className="bg-rose-800 hover:bg-rose-900" onClick={handleSave}>Save</Button>
            </div>
          </div>
        </div>
      )}

      <PageFooter />
      <ToastContainer />
    </div>
  );
}

export default ArtistProfile;
