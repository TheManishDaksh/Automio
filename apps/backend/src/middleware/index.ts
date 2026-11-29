import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "@repo/db";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const bearer = req.header("Authorization")?.replace(/^Bearer\s+/i, "");
    const accessToken: string | undefined = req.cookies?.accessToken || bearer;

    if (!accessToken) {
        return res.status(401).send("token not found or empty");
    }

    const verifyToken = jwt.verify(accessToken, process.env.ACCESSTOKEN_SECRET as string) as { id: number };
    if (!verifyToken) {
        return res.status(400).send("token is not valid");
    }
    const user = await db.orm.public.User.where({ id: verifyToken.id }).first();
    if (!user) {
        return res.status(400).send("user not found");
    }
    req.userId = user.id;
    next();
}