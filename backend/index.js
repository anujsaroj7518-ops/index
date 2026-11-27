import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import referralRoute from "./routes/referral.route.js";
import communityRoute from "./routes/community.route.js";
import aiRoute from "./routes/ai.route.js";

dotenv.config({});

const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const allowedOrigins = [
    "https://job-portal-alpha-lime.vercel.app",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || origin.startsWith("http://localhost:")) {
            callback(null, true);
        } else {
            callback(null, true); // Allow during development / preview
        }
    },
    credentials: true,
};
app.use(cors(corsOptions));

const PORT = process.env.PORT || 8000;

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", app: "INDEX API", timestamp: new Date() });
});

//api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);
app.use("/api/v1/referral", referralRoute);
app.use("/api/v1/community", communityRoute);
app.use("/api/v1/ai", aiRoute);

app.listen(PORT, () => {
    connectDB();
    console.log(`INDEX Server running at port ${PORT}`);
});