import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import prisma from "./app/config/prisma";

const PORT = process.env.PORT || 5000;


async function main() {
  try {

    await prisma.$connect();

    console.log("Database connected successfully");


    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });


  } catch (error) {

    console.log("Database connection failed", error);

    process.exit(1);

  }
}


main();