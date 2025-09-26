const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const dbConnection = async () => {
  const MONGO_DB_URL = process.env.MONGO_DB_URL;
  try {
    await mongoose.connect(MONGO_DB_URL);
    console.log("DB connection successful");
  } catch (error) {
    console.log(error);
    console.log("Error while connecting to DB");
  }
};

module.exports = { dbConnection };
