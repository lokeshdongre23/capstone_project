import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2000/api", // Update the port if different
});

export const fetchDestinations = () => API.get("/destinations");
export const fetchPackageDetails = (id) => API.get(`/packageDetail/${id}`);
export const createBooking = (bookingData) =>
  API.post("/bookings", bookingData);
