import React, { useState, useEffect, useContext } from 'react';
import Header from '../components/Header';
import PageFooter from '../../components/PageFooter';
import { Card, Button } from 'flowbite-react';
import { getAllArtistsAPI } from '../../services/allAPI';
import { Link } from 'react-router-dom';
import { SearchContext } from '../../context/ContextShare';

function Artist() {
  const { searchKey, setSearchKey } = useContext(SearchContext);

  const [artists, setArtists] = useState([]);
  const [token, setToken] = useState("");
  const [tempData, setTempData] = useState([]); // temporarily store original data

  // Fetch all artists
  const getAllArtists = async (searchKey, token) => {
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await getAllArtistsAPI(searchKey, reqHeader);
      if (result.status === 200) {
        setArtists(result.data);
        setTempData(result.data); // store a copy for filtering
      }
    } catch (err) {
      console.error("Error fetching artists:", err);
    }
  };

  // Get token from sessionStorage
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(JSON.parse(storedToken));
  }, []);

  // Fetch artists when token or searchKey changes
  useEffect(() => {
    if (token) getAllArtists(searchKey, token);
  }, [token, searchKey]);

  // Filter handler
  const handleFilter = (artForm) => {
    if (artForm === "All") {
      setArtists(tempData); // restore full list
    } else {
      setArtists(
        tempData.filter(
          (artist) =>
            artist.artForm?.toLowerCase().trim() === artForm.toLowerCase().trim()
        )
      );
    }
  };

  return (
    <div>
      <Header />

      <h1 className="text-center mt-24 text-4xl font-bold text-rose-800">
        Explore Artists
      </h1>

      {/* Search Input */}
      <div className="flex justify-center mt-8 px-4 sm:px-20">
        <input
          type="text"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          placeholder="Search artist by name or keyword"
          className="w-full max-w-xl px-4 py-2 border border-rose-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-rose-600"
        />
      </div>

      <div className="flex flex-col lg:flex-row mt-10 px-4 sm:px-20 mb-14">
        {/* Sidebar Filters */}
        <aside className="w-72 flex-none sticky top-32">
          <h1 className="mb-5 font-bold text-rose-800 text-xl mt-12">
            Filter by Art Form
          </h1>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="All"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("All")}
            />
            <label htmlFor="All" className="cursor-pointer text-gray-700">
              All
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Theyyam"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Theyyam")}
            />
            <label htmlFor="Theyyam" className="cursor-pointer text-gray-700">
              Theyyam
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Mohiniyattam"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Mohiniyattam")}
            />
            <label
              htmlFor="Mohiniyattam"
              className="cursor-pointer text-gray-700"
            >
              Mohiniyattam
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Bharatanatyam"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Bharatanatyam")}
            />
            <label
              htmlFor="Bharatanatyam"
              className="cursor-pointer text-gray-700"
            >
              Bharatanatyam
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Kathakali"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Kathakali")}
            />
            <label htmlFor="Kathakali" className="cursor-pointer text-gray-700">
              Kathakali
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Ottanthullal"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Ottanthullal")}
            />
            <label
              htmlFor="Ottanthullal"
              className="cursor-pointer text-gray-700"
            >
              Ottanthullal
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Chakyarkoothu"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Chakyarkoothu")}
            />
            <label
              htmlFor="Chakyarkoothu"
              className="cursor-pointer text-gray-700"
            >
              Chakyarkoothu
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Koodiyattam"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Koodiyattam")}
            />
            <label
              htmlFor="Koodiyattam"
              className="cursor-pointer text-gray-700"
            >
              Koodiyattam
            </label>
          </div>

          <div className="mb-2 flex items-center">
            <input
              type="radio"
              id="Kuchipudi"
              name="artForm"
              className="mr-2 cursor-pointer"
              onClick={() => handleFilter("Kuchipudi")}
            />
            <label htmlFor="Kuchipudi" className="cursor-pointer text-gray-700">
              Kuchipudi
            </label>
          </div>
        </aside>

        {/* Artists Grid */}
        <section className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artists.length > 0 ? (
              artists.map((artist) => (
                <Link to={`/viewprofile/${artist._id}`} key={artist._id}>
                  <Card className="block rounded-lg bg-rose-100 shadow hover:shadow-lg transition-shadow max-w-xs mx-auto">
                    <img
                      src={artist.profile || "https://via.placeholder.com/150"}
                      alt={artist.username}
                      className="w-full h-55 object-cover rounded-t-lg"
                    />
                    <div className="p-4 text-center">
                      <h3 className="text-lg font-semibold text-rose-900">
                        {artist.username}
                      </h3>
                      <p className="text-rose-900 mt-1">
                        {artist.artForm} • {artist.location}
                      </p>
                      <p className="text-yellow-500 mt-1 font-semibold">
                        ★ {artist.rating || "4.5"} / 5
                      </p>
                      <div className="flex justify-center mt-4">
                        <Button className="px-6 py-2 rounded-full bg-rose-800 text-white font-semibold hover:bg-rose-900 transition">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            ) : (
              <p className="text-center text-gray-600 mt-10">No artists found</p>
            )}
          </div>
        </section>
      </div>

      <PageFooter />
    </div>
  );
}

export default Artist;
