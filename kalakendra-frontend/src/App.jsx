import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './users/pages/Home'
import Auth from './pages/Auth'
import Contact from './users/pages/Contact'
import About from './users/pages/About'
import MyBooking from './users/pages/MyBooking'
// import Plan from './users/pages/Plan'
import Artist from './users/pages/Artist'
import ViewProfile from './users/pages/ViewProfile'
import BookingPage from './users/pages/BookingPage'
import Profile from './users/pages/Profile'

import AdminHome from './admin/pages/AdminHome'
import AdminSettings from './admin/pages/AdminSettings'
import AdminArtists from './admin/pages/AdminArtists'
import AdminBooking from './admin/pages/AdminBooking'
// import AdminSubscription from './admin/pages/AdminSubscription'


import ArtistHome from './artists/pages/ArtistHome'
import Portfolio from './artists/pages/Portfolio'
import ArtistProfile from './artists/pages/ArtistProfile'
import ArtistReview from './artists/pages/ArtistReview'






function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/mybooking' element={<MyBooking/>}/>
        {/* <Route path='/plan' element={<Plan/>}/> */}
        <Route path='/artist' element={<Artist/>}/>
        <Route path="/viewprofile/:id" element={<ViewProfile />} />
         <Route path="/bookingpage/:id" element={<BookingPage />} />
          <Route path='/profile' element={<Profile />} />
        

        <Route path='/artist-home' element={<ArtistHome/>}/>
        <Route path='/artist-portfolio' element={<Portfolio/>}/>
        <Route path='/artist-profile' element={<ArtistProfile/>}/>
        <Route path='/artist-review' element={<ArtistReview/>}/>


        <Route path='/admin-home' element={<AdminHome/>}/>
        <Route path='/admin-settings' element={<AdminSettings/>}/>
        <Route path='/admin-artists' element={<AdminArtists/>}/>
        <Route path='/admin-booking' element={<AdminBooking/>}/>
        {/* <Route path='/admin-subscription' element={<AdminSubscription/>}/> */}


      </Routes>
    </>
  )
}

export default App
