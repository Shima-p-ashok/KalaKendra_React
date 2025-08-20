const Artist = require('../models/artistModel')
const jwt = require('jsonwebtoken')


// Get Artist Profile
exports.getProfile = async (req, res) => {
    try {
        const email = req.payload.email; // ✅ comes from JWT payload
        const artist = await Artist.findOne({ email }).select("-password"); // exclude password

        if (!artist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        res.json(artist);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

//update artist profile
exports.updateArtistProfile = async (req, res) => {
    console.log("Inside Artist Profile Update");

    // Destructure values from request body
    const { username, artForm, location, phone, bio, profile } = req.body;

    // Use uploaded file if exists, else keep existing profile
    const pro = req.file ? req.file.filename : profile;

    // Get email from JWT payload
    const email = req.payload.email;
    console.log(username, artForm, location, phone, bio, pro, email);

    try {
        // Update artist details
        const artistDetails = await Artist.findOneAndUpdate(
            { email },
            { username, artForm, location, phone, bio, profile: pro },
            { new: true }
        );

        await artistDetails.save();

        // Convert profile to full URL for frontend
        const serverUrl = process.env.SERVER_URL || "http://localhost:3000";
        const profileUrl = artistDetails.profile ? `${serverUrl}/uploads/${artistDetails.profile}` : "";

        res.status(200).json({ ...artistDetails._doc, profile: profileUrl });
    } catch (err) {
        console.error(err);
        res.status(500).json("Err: " + err);
    }
};

// Get All Artists
exports.getAllArtists = async (req, res) => {
  console.log("Inside getAllArtists");
  const searchKey = req.query.search || "";

  try {
    const query = {
      username: { $regex: searchKey, $options: "i" } // search by artist name only
    };

    const allArtists = await Artist.find(query)
    res.status(200).json(allArtists);
  } catch (err) {
    console.error(err);
    res.status(500).json("Error: " + err.message);
  }
};


// Get single artist by ID
exports.getAArtist = async (req, res) => {
  const id = req.params.id;
  try {
    const artist = await Artist.findById(id).select("-password");
    if (!artist) return res.status(404).json({ message: "Artist not found" });
    res.status(200).json(artist);
  } catch (err) {
    res.status(500).json("Error: " + err);
  }
};