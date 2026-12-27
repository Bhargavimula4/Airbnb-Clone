
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    property: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Property"
    },
    checkIn: Date,
    checkOut: Date,
    guests: Number,
    nights: Number,
    totalPrice: Number
});

module.exports = mongoose.model("Booking", bookingSchema);
