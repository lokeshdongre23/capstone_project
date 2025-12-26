import destinationModel from "../../models/destinationSchema";
import { Request, Response } from "express";

export const createDestination = async (req: Request, res: Response) => {
  try {
    const body = req.body;

    // velidation to check if exesting
    const existing = await destinationModel.findOne({ dname: body.dname });
    if (existing) {
      return res.status(400).json({ message: "Destination already exists" });
    }

    const destination = new destinationModel({
      dname: body.dname,
      description: body.description,
      price: body.price,
    });

    const savedDestination = await destination.save();

    res.status(201).json({
      message: "Destination created successfully",
      destination: savedDestination,
    });
  } catch (error) {
    console.error("Error creating destination:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
