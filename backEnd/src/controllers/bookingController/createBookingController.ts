import bookingModel from "../../models/bookingSchema";
import { Request, Response } from "express";
import destinationModel from "../../models/destinationSchema";

const createBooking = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    // const destination = await destinationModel.findOne({
    //   destinationId: body.destinationId,
    // });
    const destination = await destinationModel.findById(body.destinationId);
    //   await bookingModel.create({
    //     userName: body.userName,
    //     destinationId: body.destinationId,
    //     travelDate: body.travelDate,
    //   });

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    const bookings = new bookingModel({
      userName: body.userName,
      destinationId: destination._id,
      travelDate: body.travelDate,
    });

    const saveBooking = await bookings.save();

    res.status(200).json({
      Message: "user created SucessFully....",
      "Bokking Detail": saveBooking,
    });
  } catch (error) {
    console.log("Error:", error);
  }
};

export default createBooking;
