import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import PageFooter from '../../components/PageFooter';
import { serverURL } from '../../services/serverURL';
import { getArtistByIdAPI } from '../../services/allAPI';

function ViewProfile() {
  const { id } = useParams(); // get artist ID from URL
  const [artistData, setArtistData] = useState({});
  const [portfolioImages, setPortfolioImages] = useState([]);
  const [token, setToken] = useState("");

  // Fetch artist data
  const getArtist = async (artistId) => {
    if (!artistId || !token) return;

    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const result = await getArtistByIdAPI(artistId, reqHeader);

      if (result.data) {
        setArtistData(result.data);
        setPortfolioImages(result.data.portfolio || []);
      }
    } catch (err) {
      console.error("Error fetching artist:", err);
    }
  };

  // Load token from session
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(JSON.parse(storedToken));
  }, []);

  // Fetch artist when token & id are ready
  useEffect(() => {
    if (token && id) getArtist(id);
  }, [token, id]);

  return (
    <div>
      <Header />
      <div className="min-h-screen flex flex-col bg-rose-50">
        <main className="container mx-auto px-4 py-10 flex-grow mt-15">
          <h1 className="text-center text-4xl font-extrabold text-rose-700 mb-10">
            {artistData.username || "Artist Name"} - Profile
          </h1>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Artist Info */}
            <div className="md:w-1/3 text-center">
              <img
                src={artistData.profile}
                alt=""
                className="rounded-full w-48 h-48 mx-auto object-cover shadow-lg"
              />
              <h2 className="text-2xl font-bold mt-4 text-rose-700">{artistData.username || "Unknown"}</h2>
              <p className="text-lg text-rose-600">{artistData.artForm || "Art Form"}</p>
              <p className="text-gray-700">{artistData.location || "Location"}</p>
              <div className="mt-4">
                {artistData.email && (
                  <a href={`mailto:${artistData.email}`} className="block text-rose-700 hover:underline">
                    {artistData.email}
                  </a>
                )}
                {artistData.phone && (
                  <a href={`tel:${artistData.phone}`} className="block text-rose-700 hover:underline">
                    {artistData.phone}
                  </a>
                )}
              </div>
              
            </div>

            {/* Biography & Portfolio */}
            <div className="md:w-2/3">
              <section className="mb-8">
                <h3 className="text-3xl font-semibold text-rose-700 mb-4">Biography</h3>
                <p className="text-gray-700">{artistData.bio || "No biography available."}</p>
              </section>

              <section>
                <h3 className="text-3xl font-semibold text-rose-700 mb-6 text-center">Portfolio</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {portfolioImages.length > 0 ? (
                    portfolioImages.map((img, index) => (
                      <img
                        key={index}
                        src={`${serverURL}/upload/${img}`}
                        alt={`Portfolio ${index + 1}`}
                        className="w-[300px] h-[400px] rounded-lg shadow-lg object-cover cursor-pointer hover:scale-105 transition-transform mx-auto"
                      />
                    ))
                  ) : (
                    <p className="text-gray-500 col-span-3 text-center">No portfolio images</p>
                  )}
                </div>
              </section>

             
            </div>

          </div>
          {/* Availability Section */}
<section className="mt-12">
  <h3 className="text-3xl font-semibold text-rose-700 mb-6 text-center">
    Availability
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
    {/* Example dates - replace with dynamic data later */}
    <div className="bg-white border border-rose-200 rounded p-4 flex flex-col items-center">
      <span className="text-gray-700">August 17, 2025</span>
      <span className="mt-2 px-3 py-1 rounded font-semibold bg-green-100 text-green-700">
        Available
      </span>
    </div>
    <div className="bg-white border border-rose-200 rounded p-4 flex flex-col items-center">
      <span className="text-gray-700">August 18, 2025</span>
      <span className="mt-2 px-3 py-1 rounded font-semibold bg-red-100 text-red-700">
        Not Available
      </span>
    </div>
    <div className="bg-white border border-rose-200 rounded p-4 flex flex-col items-center">
      <span className="text-gray-700">August 19, 2025</span>
      <span className="mt-2 px-3 py-1 rounded font-semibold bg-green-100 text-green-700">
        Available
      </span>
    </div>
  </div>
</section>

 <div className="mt-10 text-center">
                <Link to={`/bookingpage/${artistData._id}`}>
                  <button className="bg-rose-800 text-white px-7 py-2 rounded-full font-semibold hover:bg-rose-900 transition">
                     Book Now
                  </button>
                </Link>
              </div>

        </main>
        <PageFooter />
      </div>
    </div>
  );
}

export default ViewProfile;
