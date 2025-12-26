// console.log("hello from server");
// import Statements
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import dbConnection from "./db/dbConnection";
import cors from "cors";
import destinationRouter from "./routers/destinationRout";
import bookingRoute from "./routers/bookingRouts";
const app = express();

// middle Wares
dotenv.config();
app.use(cors()); // use to enable the core polics
app.use(express.json());

const port = process.env.PORT;
// DB Connection
dbConnection();

// EndPoints
app.get("/favicon.ico", () => {
  return "";
});

// Destination
app.use("/api", destinationRouter);
// booking
app.use("/api", bookingRoute);

// -> This is use to cheack the server is runnning or not
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome Brooo");
});

// connecting the server in #PORT(definein .env file)
app.listen(port, () => {
  console.log(`Server satarded on port ${port}`);
});
