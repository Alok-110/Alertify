import express from "express";
import dotenv from "dotenv";
import { prisma } from "./config/db";


dotenv.config();
const app = express();
app.use(express.json());


app.get("/health", (req,res) => {

    res.json({
        status: "ok",
        message: "Alertify server running",
    })
})


const PORT = process.env.PORT || 3000

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`App listening at port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
};

startServer();