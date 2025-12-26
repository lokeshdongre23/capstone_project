import mongoose, { Schema } from "mongoose";

interface Idestination {
  dname: string;
  description: string;
  price: number;
}

const destinationSchema = new Schema<Idestination>({
  dname: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

const destinationModel = mongoose.model("destination", destinationSchema);

export default destinationModel;
