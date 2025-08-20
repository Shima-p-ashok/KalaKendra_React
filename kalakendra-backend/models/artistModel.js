const mongoose = require('mongoose');

const artistSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "artist"
    },
    profile: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        default: "KalaKendra Artist"
    },
    artForm: {
         type: String,
         required: false,
         default: ""
    },
    location: {
        type: String,
        default: ""
    },
    rating: {
        type: Number,
        default: 0
    },
    reviewsCount: {
        type: Number,
        default: 0
    },
    portfolio: {
        type: Array,
        default: []
    },
    // New field for availability
    availability: [
        {
            date: { type: Date, required: true },
            status: { type: String, enum: ["Available", "Not Available"], default: "Available" }
        }
    ],
    // New field for bookings
    bookings: [
        {
            organizerId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
            eventDate: { type: Date, required: true },
            eventTime: { type: String, required: true },
            venue: { type: String, required: true },
            description: { type: String, required: true },
            status: { type: String, enum: ["Pending", "Confirmed", "Cancelled"], default: "Pending" }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("artists", artistSchema);
