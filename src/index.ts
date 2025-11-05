import express, { Request, Response, Router } from "express";
import router from "./routes";
import connectDB from "./config/db";
import path from "path";

const app = express();
const PORT = 3000;

 

// Static folder for images
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Static folder for uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", router)
connectDB()

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
