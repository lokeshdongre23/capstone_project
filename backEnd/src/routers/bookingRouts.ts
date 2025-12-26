import { Router } from "express";
import createBooking from "../controllers/bookingController/createBookingController";

const bookingRoute = Router();

bookingRoute.post("/bookings", createBooking);

export default bookingRoute;
