import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from "express-rate-limit";
import { login, signupUser, me, changePassword, forgetPassword, resetPassword, logoutUser } from "./controllers/auth.controller.ts";
import { authMiddleware } from "./middleware/index.ts";

export const app = express();
const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 50,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: "too much request you want to spoil my well written api",
    statusCode: 429,
})

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(limiter);

app.post("/api/login", login);
app.post("/api/signup", signupUser);
app.get("/api/me", authMiddleware, me);
app.post("/api/change-password", authMiddleware, changePassword);
app.post("/api/forget-password", forgetPassword);
app.post("/api/reset-password", resetPassword);
app.post("api/logout", authMiddleware, logoutUser);
