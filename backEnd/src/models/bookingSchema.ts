import mongoose, { Schema } from "mongoose";

interface Ibooking {
  userName: String;
  destinationId: Number;
  travelDate: Date;
}

const bookingSchema = new Schema<Ibooking>({
  userName: {
    type: String,
    required: true,
  },
  destinationId: {
    type: Number,
    ref: "destination",
    required: true,
  },
  travelDate: {
    type: Date,
    required: true,
  },
});

const bookingModel = mongoose.model("booking", bookingSchema);

export default bookingModel;
