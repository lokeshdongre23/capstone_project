import mongoose from "mongoose";
/*
USe Case: This perticular method is use to connect the NOde js To the DataBAse
using the mongodb data Base;
DBname = travelmate
*/

const dbConnection = async () => {
  const connectUri = process.env.MONGO_DB_URI as string;
  await mongoose
    .connect(connectUri)
    .then(() => {
      console.log("DataBAse IS connected.................");
    })
    .catch((error) => {
      console.error("Somthin Goes Wrong..", error);
    });
};

export default dbConnection;
