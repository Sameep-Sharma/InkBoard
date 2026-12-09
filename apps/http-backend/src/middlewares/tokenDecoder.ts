import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export function middleware(req: any, res: any, next: any) {
  const token = req.headers["authorization"] ?? "";

  try {                        
    const decodedToken = jwt.verify(token, JWT_SECRET);

    if (decodedToken && typeof decodedToken !== "string" && decodedToken.userId) {
      req.userId = decodedToken.userId;
      return next();
    }

    return res.status(401).json({ message: "Invalid token" });

  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}