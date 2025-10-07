import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
    required: true,
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String },
  status: { type: String, enum: ["Pending", "Approved"], default: "Pending" },
});

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
