import React from 'react'
import Header from '../components/Header'
import PageFooter from '../../components/PageFooter'
import { Button } from 'flowbite-react'
import { Link } from 'react-router-dom'
import { MdExplore } from "react-icons/md"
import { FaPlayCircle } from "react-icons/fa"
import { Carousel } from 'flowbite-react';


function Home() {
    
  
  return (
    <div>
      <Header />

      <section
        className="bg-cover bg-fixed min-h-screen text-white"
        style={{
          backgroundImage: "url('https://i.pinimg.com/originals/98/96/8f/98968fd4cdeeb3302a2791b2e7cb9a02.jpg')",
          backgroundPositionY: '20%'}}>
        <div className="bg-black/40 w-full h-full">
          <div className="flex items-center justify-start min-h-screen px-6 md:px-20">
            <div className="max-w-2xl space-y-6 pt-46">
              <h1 className="text-5xl font-extrabold leading-tight drop-shadow-md">
                Experience the Soul of Tradition with <span className="text-yellow-300">KalaKendra</span>
              </h1>
              <p className="text-lg text-white/90 drop-shadow">
                Discover and book India’s most vibrant classical and folk artists — from Kathakali to Theyyam and beyond.
              </p>
              <div className="flex gap-4">
                <Link to="/artist">
                  <Button color="light" className="text-[#d62e61] font-semibold flex items-center gap-2">
                    <MdExplore className="text-xl" />
                    Explore Artists
                  </Button>
                </Link>
                {/* <Link to="/plan">
                  <Button className="bg-yellow-300 text-[#d62e61] hover:bg-yellow-400 font-semibold flex items-center gap-2">
                    <FaPlayCircle />
                    View Plans
                  </Button>
                </Link> */}
              </div>
            </div>
          </div>
        </div>
      </section>


      <div className="text-center py-10 bg-white text-rose-800 font-semibold text-xl tracking-wider">
        Celebrating Culture | Connecting Creators | Curated for You
      </div>

      <section className="bg-white py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-rose-800 mb-6">Categories</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-rose-800 font-semibold">

          <Link to="/explore/kathakali">
            <div className="bg-pink-100 hover:bg-pink-200 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <img
                src="https://t3.ftcdn.net/jpg/04/07/58/06/360_F_407580695_eY4inUudwTMGryj3rjQonCHFhEjy2dlW.jpg"
                alt="Kathakali"
                className="w-full h-64 object-cover"
              />
              <div className="py-5 text-lg">Kathakali</div>
            </div>
          </Link>


          <Link to="/explore/bharatanatyam">
            <div className="bg-pink-100 hover:bg-pink-200 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <img
                src="https://i.pinimg.com/originals/98/96/8f/98968fd4cdeeb3302a2791b2e7cb9a02.jpg"
                alt="Bharatanatyam"
                className="w-full h-64 object-cover"
              />
              <div className="py-5 text-lg">Bharatanatyam</div>
            </div>
          </Link>

          <Link to="/explore/mohiniyattam">
            <div className="bg-pink-100 hover:bg-pink-200 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <img
                src="https://kerala.me/wp-content/uploads/2015/11/Mohiniyattam.jpg"
                alt="Mohiniyattam"
                className="w-full h-64 object-cover"
              />
              <div className="py-5 text-lg">Mohiniyattam</div>
            </div>
          </Link>

          <Link to="/explore/theyyam">
            <div className="bg-pink-100 hover:bg-pink-200 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <img
                src="https://tse2.mm.bing.net/th/id/OIP.WAO8hAO3eON1xiq8IUXA4gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Theyyam"
                className="w-full h-64 object-cover"
              />
              <div className="py-5 text-lg">Theyyam</div>
            </div>
          </Link>
        </div>

        <div className="mt-10">
          <Link to="/artist">
            <button className="bg-rose-800 text-white hover:bg-pink-900 px-6 py-3 rounded-full shadow-md transition duration-300">
              Explore More Artists
            </button>
          </Link>
        </div>
      </section>

      <section className="bg-white py-16 px-6 md:px-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <img
            src="https://images.squarespace-cdn.com/content/v1/566f46d11c12100c114103e0/1596743972976-1MJ6HXJP91BFC4GB13ML/image-by-granthalverson+Ranee.jpg"
            alt="Artist"
            className="w-full h-96 object-cover rounded-xl"
          />
          <img
            src="https://mapacademy.io/wp-content/uploads/2022/04/theyyam-2s.jpg"
            alt="Performer"
            className="w-full h-96 object-cover rounded-xl"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-extrabold text-rose-800 leading-snug">
              We Provide Talented <br /> Artist The Best Service
            </h2>
            <p className="text-[#6E0D25] text-base mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget
              dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
              nascetur ridiculus mus.
            </p>
            <Link to={'/about'}>
              <button className="mt-6 bg-rose-800 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-full transition">
                Learn More
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6 text-[#d62e61]">

            <div className="bg-pink-100 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-3xl mb-2">✅</div>
              <h4 className="font-bold text-lg">Certified Team</h4>
              <p className="text-sm text-[#6E0D25] mt-2">
                Experts in classical and folk art with proven excellence.
              </p>
            </div>

            <div className="bg-pink-100 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-3xl mb-2">🌍</div>
              <h4 className="font-bold text-lg">Global Label</h4>
              <p className="text-sm text-[#6E0D25] mt-2">
                Artists recognized on global stages and international platforms.
              </p>
            </div>

            <div className="bg-pink-100 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-3xl mb-2">💃</div>
              <h4 className="font-bold text-lg">235+</h4>
              <p className="text-sm text-rose-800 mt-2">Artists Joined</p>
            </div>

            <div className="bg-pink-100 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-3xl mb-2">🎬</div>
              <h4 className="font-bold text-lg">180+</h4>
              <p className="text-sm text-rose-800 mt-2">Programs Released</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pink-50 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-rose-800 text-center mb-10">Featured Artists</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white shadow-md text-center rounded-xl overflow-hidden hover:shadow-lg transition">
            <img
              src="https://thedanceindia.com/wp-content/uploads/2020/11/GP-image1-edited.jpg"
              alt="Kalamandalam Gopi"
              className="w-full h-80 object-cover"
            />
            <div className="bg-white py-4 px-4">
              <h3 className="text-xl font-bold text-rose-800">Kalamandalam Gopi</h3>
              <p className="text-gray-600 text-sm">Kathakali • Thrissur, Kerala</p>
              <p className="text-sm text-gray-500">40+ years experience</p>
            </div>
          </div>

          <div className="bg-white shadow-md text-center rounded-xl overflow-hidden hover:shadow-lg transition">
            <img
              src="https://1.bp.blogspot.com/-f6UKdB4CCVc/TgHvJy9Om0I/AAAAAAAAD6s/XWVWtkS8qak/s1600/Shobhana-707252.jpg"
              alt="Shobana"
              className="w-full h-80 object-cover"
            />
            <div className="bg-white py-4 px-4">
              <h3 className="text-xl font-bold text-rose-800">Shobana</h3>
              <p className="text-gray-600 text-sm">Bharatanatyam • Chennai, Tamil Nadu</p>
              <p className="text-sm text-gray-500">National Award Winner</p>
            </div>
          </div>

          <div className="bg-white shadow-md text-center rounded-xl overflow-hidden hover:shadow-lg transition">
            <img
              src="https://ottanthullalkannan.com/UserStyle/images/Kannan-rtImg.jpg"
              alt="Peruvannan Rajan"
              className="w-full h-80 object-cover"
            />
            <div className="bg-white py-4 px-4">
              <h3 className="text-xl font-bold text-rose-800">Peruvannan Rajan</h3>
              <p className="text-gray-600 text-sm">Theyyam • Kannur, Kerala</p>
              <p className="text-sm text-gray-500">30+ years experience</p>
            </div>
          </div>

          <div className="bg-white shadow-md text-center rounded-xl overflow-hidden hover:shadow-lg transition">
            <img
              src="https://palliumindiausa.org/wp-content/uploads/2024/05/Prakash.jpeg"
              alt="Prakash Menon"
              className="w-full h-80 object-cover"
            />
            <div className="bg-white py-4 px-4">
              <h3 className="text-xl font-bold text-rose-800">Prakash Menon</h3>
              <p className="text-gray-600 text-sm">Theyyam Performer • Kannur, Kerala</p>
              <p className="text-sm text-gray-500">Rooted in ritual and cultural storytelling</p>
            </div>
          </div>

          <div className="bg-cover text-center rounded-lg shadow-lg flex flex-col items-center justify-center p-8 col-span-1 md:col-span-1 lg:col-span-1">
            <div className="text-[#d62e61] text-4xl mb-4">🎤</div>
            <h3 className="text-xl font-bold text-rose-800 mb-2">Explore More Artists</h3>
            <p className="text-rose-800 text-sm mb-4">Discover artists, traditions and talent across India.</p>
            <Link to={'/artist'}><button className="bg-rose-800 hover:bg-pink-600 text-white px-6 py-2 rounded-full text-sm">View More</button></Link>
          </div>

          <div className="bg-white shadow-md text-center rounded-xl overflow-hidden hover:shadow-lg transition">
            <img
              src="https://en.channeliam.com/wp-content/uploads/2024/12/@mridanga_naadam-Guinness-world-record-event-photoshoot-12000-bharatanatyam-performers-performing-in-kaloor-international-stadium-on-%F0%9D%97%97%F0%9D%97%98%F0%9D%97%96-29%F0%9D%98%81%F0%9D%97%B5-2024-@divyaaunni-Costume-@kalyansilksJewellery-@joya-7-1024x1024.webp"
              alt="Ankita Rao"
              className="w-full h-80 object-cover"
            />
            <div className="bg-white py-4 px-4">
              <h3 className="text-xl font-bold text-rose-800">Divya Unni</h3>
              <p className="text-gray-600 text-sm">Mohiniyattam Dancer • Thrissur, Kerala</p>
              <p className="text-sm text-gray-500">A classical blend of grace and tradition</p>
            </div>
          </div>

        </div>
      </section>


      <section className="bg-white py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-rose-800 text-center mb-12">What Our Users Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-pink-50 border border-[#d62e61]/20 p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://randomuser.me/api/portraits/women/65.jpg"
                alt="User 1"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-[#d62e61]">Ananya Pillai</h4>
                <p className="text-sm text-gray-500">Thrissur, Kerala</p>
              </div>
            </div>
            <p className="text-sm text-[#6E0D25]">
              "KalaKendra helped us book the best artist for our temple festival. The process was
              seamless and the performance was unforgettable!"
            </p>
            <div className="mt-4 text-yellow-500">★★★★★</div>
          </div>


          <div className="bg-pink-50 border border-[#d62e61]/20 p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://randomuser.me/api/portraits/men/48.jpg"
                alt="User 2"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-[#d62e61]">Ramesh Nair</h4>
                <p className="text-sm text-gray-500">Kochi, Kerala</p>
              </div>
            </div>
            <p className="text-sm text-[#6E0D25]">
              "I subscribed to the premium plan and booked artists for three cultural events. Truly a
              game changer for organizers!"
            </p>
            <div className="mt-4 text-yellow-500">★★★★★</div>
          </div>


          <div className="bg-pink-50 border border-[#d62e61]/20 p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://randomuser.me/api/portraits/women/30.jpg"
                alt="User 3"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-[#d62e61]">Sneha Krishnan</h4>
                <p className="text-sm text-gray-500">Bangalore, India</p>
              </div>
            </div>
            <p className="text-sm text-[#6E0D25]">
              "The artist selection is amazing. I loved the detailed profiles and the booking
              confirmation was instant!"
            </p>
            <div className="mt-4 text-yellow-500">★★★★★</div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  )
}

export default Home
