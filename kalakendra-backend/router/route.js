// import express
const express = require('express')
const artistcontroller = require('../controllers/artistController')
const usercontroller = require('../controllers/userController')
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')

// create an instance
const route = new express.Router()

// User Authentication Routes
route.post('/api/register', usercontroller.register)
route.post('/api/login', usercontroller.login)
route.post('/api/google-login', usercontroller.googleAuth)

// Artist Routes
route.get('/api/artist/profile', jwtMiddleware, artistcontroller.getProfile)
route.put('/api/updateArtist', jwtMiddleware, multerMiddleware.single('profile'), artistcontroller.updateArtistProfile);

// Get all artists 
route.get('/api/artist/all', artistcontroller.getAllArtists);
route.get('/api/artist/:id', jwtMiddleware, artistcontroller.getAArtist);

route.put('/api/updateAdmin', jwtMiddleware, multerMiddleware.single('profile'), usercontroller.updateAdminDetails )
route.get('/api/admin-Details', jwtMiddleware, usercontroller.getAdminDetails)


// export the route
module.exports = route
