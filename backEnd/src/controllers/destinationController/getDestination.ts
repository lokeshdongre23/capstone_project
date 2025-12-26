/*
Name :destinationController
Working:This controller iis use to get the all the destination which are
        presend in hte dataBase table(destination)
*/

import { Request, Response } from "express";

// import bookingModel from "../../models/bookingSchema";
import destinationModel from "../../models/destinationSchema";

const getDestination = async (req: Request, res: Response) => {
  const destination = await destinationModel.find({});
  res.status(200).send(destination);
};

export default getDestination;
