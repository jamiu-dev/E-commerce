import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectToDatabase from "./config/db.js";
import router from "./routes/auth.js";

const userRoute = router;

// Cofigure the .env file
dotenv.config();
connectToDatabase();

const PORT = 5000;
const app = express();

// Setup middlewares
// Cors allow all origins

app.use(cors({origin: "*"}));
app.use(express.json())
app.use('/auth', userRoute);


app.get('/', (req, res) => {
    res.send("Welcome to node.js!");
});

app.listen(PORT, ()=> {
    console.log(`Server started at port ${PORT} 🚀`);
    console.log(`Visit site at http://localhost:${PORT} 😎`);
    console.log(`Happy Coding 🎉🎉🎉`);
});
