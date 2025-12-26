/*
Name: destinationRouts
use Case:This Route define the which type of request are performed
         on the destination.
*/
import { Router } from "express";
import getDestination from "../controllers/destinationController/getDestination";
import detailControl from "../controllers/destinationController/detailController";
import { createDestination } from "../controllers/destinationController/createDestinationController";

const destinationRouter = Router();

destinationRouter.get("/destinations", getDestination);
destinationRouter.get("/packageDetail/:id", detailControl);
destinationRouter.post("/admin/createdestination", createDestination);

export default destinationRouter;
