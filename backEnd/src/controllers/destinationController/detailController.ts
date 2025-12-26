/*
Name : DetailController
Use Case:This Controller method is used to fetch the data of perticular
         Destination Detail like if the destination is goa then by this controller
         we will get the detail of the goa Package:
        destination{
            dname: GOA,
            description: THis is 3 day 4 night Goa packege,
            price: $10,
        }
*/

import { Request, Response } from "express";
import destinationModel from "../../models/destinationSchema";

const detailControl = async (req: Request, res: Response) => {
  const destinationId = req.params.id;
  //   const destinationId = req.body.dname;
  //   console.log(destinationId);
  const getDetail = await destinationModel.findById(destinationId);
  //   const getDetail = await destinationModel.findOne({ dname: destinationId });

  if (!getDetail) {
    res.status(404).json({
      message: "Package not found with this Id",
    });

    res.status(200).json({
      message: "heheh",
    });
  }
};

export default detailControl;
