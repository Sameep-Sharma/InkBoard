import jwt from "jsonwebtoken";
export function middleware(req: any, res: any, next: any) {


  const token = req.headers["authorization"] ?? "";

  const decodedToken = jwt.verify(token, process.env.JWT_SECRET!);
  if (decodedToken && (decodedToken as any).userId) {
    req.userId = (decodedToken as any).userId;
    next();
  }
  else{
    res.status(401).json({ message: "Invalid token" });
  }



}
