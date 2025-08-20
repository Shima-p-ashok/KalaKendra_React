const users = require('../models/userModel')
const Artist = require('../models/artistModel');
const jwt = require('jsonwebtoken')

// 1. Register

exports.register = async (req, res) => {
    const { username, email, password, role, bio, artForm } = req.body;
    try {
        if (role === "artist") {
            // Check in artist collection
            const existingArtist = await Artist.findOne({ email });
            if (existingArtist) return res.status(401).json("Artist already exists...");

            const newArtist = new Artist({
                username,
                email,
                password,
                role,
                bio: bio || "KalaKendra Artist",
                artForm: artForm || "",
                portfolio: [],
                location: "",
                rating: 0,
                reviewsCount: 0,
                profile: ""
            });

            await newArtist.save();
            return res.status(200).json(newArtist);
        } else {
            // Normal user
            const existingUser = await users.findOne({ email });
            if (existingUser) return res.status(401).json("User already exists...");

            const newUser = new users({
                username,
                email,
                password,
                role,
                bio: bio || "KalaKendra User",
                profile: ""
            });

            await newUser.save();
            return res.status(200).json(newUser);
        }
    } catch (err) {
        res.status(500).json(err);
    }
};



// 2. Login
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // First check in users
        let existingUser = await users.findOne({ email }).lean();

        // If not found in users, check in artists
        if (!existingUser) {
            existingUser = await Artist.findOne({ email }).lean();
        }

        if (!existingUser) return res.status(401).json("User not found!");

        // Compare password
        const storedPassword = String(existingUser.password).trim();
        const inputPassword = String(password).trim();

        if (storedPassword !== inputPassword) {
            return res.status(401).json("Incorrect password.");
        }

        delete existingUser.password;

        // Generate JWT token
        const token = jwt.sign(
            { email: existingUser.email, role: existingUser.role },
            'Superkey2025'
        );

        res.status(200).json({ user: existingUser, token });

    } catch (err) {
        res.status(500).json(err);
    }
};


// 3. Google Authentication
exports.googleAuth = async (req, res) => {
    const { username, email, password, photo } = req.body;
    try {
        let existingUser = await users.findOne({ email }).lean();
        if (!existingUser) {
            const newUser = new users({ username, email, password, role: "user", profile: photo });
            await newUser.save();

            existingUser = newUser.toObject();
            delete existingUser.password;
        }

        const token = jwt.sign(
            { email: existingUser.email, role: existingUser.role }, 'Superkey2025'
        );
        console.log(token);
        

        res.status(200).json({ user: existingUser, token });
    } catch (err) {
        res.status(500).json(err);
    }
};

//----------------------------------ADMIN--------------------------------------
exports.updateAdminDetails = async (req, res) => {
  console.log("Inside Admin Profile Update");

  const { username, password, profile } = req.body;
  const pro = req.file ? req.file.filename : profile;
  const email = req.payload.userMail; // from JWT payload

  console.log(username, password, pro, email);

  try {
    const adminDetails = await users.findOneAndUpdate(
      { email },
      { username, email, password, profile: pro },
      { new: true }
    );
    if (!adminDetails) {
  return res.status(404).json({ message: "Admin not found" });
}

res.status(200).json(adminDetails);
  } catch (err) {
    res.status(500).json("Err: " + err);
  }
};

exports.getAdminDetails=async(req, res)=>{
    const email = req.payload.userMail
    try{
        const adminDetails = await users.find({email, role:"Admin"})
        if (!adminDetails || adminDetails.length === 0) {
  return res.status(404).json({ message: "Admin not found" });
}


        else{
             res.status(200).json(adminDetails)
        }
    }catch(err){
        res.status(500).json("Err" + err)
    }
}
