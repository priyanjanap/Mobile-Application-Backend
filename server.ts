// @ts-ignore
import express, { Request, Response } from "express";
import DogController from "./src/controller/DogController";
// @ts-ignore
import cors from 'cors';
// @ts-ignore
import bodyParser from 'body-parser';
import mongoose from "mongoose";
const app = express();
const port = 5000;

mongoose.connect("mongodb://localhost:27017/mobileAppDogg");

app.use(cors());

app.use(bodyParser.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Application is running");
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});

app.use("/api", DogController)