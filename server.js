import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import urlRoute from "./Routes/UrlRoute.js";
import connectDB from "./config/DBconnection.js";
dotenv.config();
await connectDB();
const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/url",urlRoute);


app.listen(process.env.Port ,()=>{
    console.log(`server is running in port ${process.env.Port}`);
})