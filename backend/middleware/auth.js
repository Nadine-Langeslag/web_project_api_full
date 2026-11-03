import jwt from "jsonwebtoken";
import secret from "../utils/config.js";

const auth = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(403).json({
      message: "Se requiere autorización",
    });
  }
  const token = authorization.replace("Bearer ", "");

  let payload;

  try {
    payload = jwt.verify(token, secret);
  } catch (err) {
    return res.status(403).json({
      message: "Se requiere autorización",
    });
  }
  req.user = payload;

  next();
};

export default auth;
