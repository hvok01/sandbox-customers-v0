import { MongoClient } from "mongodb";

const express = require("express");
const body = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();

async function start() {
  try {
    const app = express();

    const mongo = await MongoClient.connect(process.env.MONGODB_REAL);

    await mongo.connect();

    app.db = mongo.db();

    app.use(
      body.json({
        limit: "500kb",
      })
    );

    // Routes

    app.use("/customers", require("./routes/customers"));

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    console.log(error);
  }
}

start();
