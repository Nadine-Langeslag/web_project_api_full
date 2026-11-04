import express from "express";
import mongoose from "mongoose";
import { errors } from "celebrate";
import cors from "cors";
import { createUser, login } from "./controllers/users.js";
import auth from "./middleware/auth.js";
import usersRouter from "./routes/users.js";
import cardsRouter from "./routes/cards.js";
import errorHandler from "./middleware/error.js";
import { validateSignin, validateSignup } from "./middleware/validations.js";
import { requestLogger, errorLogger } from "./middleware/logger.js";
import { mongoUri } from "./utils/config.js";

const app = express();

const { NODE_ENV, MONGODB_URI } = process.env;

// El frontend corre en otro puerto. Sin estos encabezados el navegador
// bloquea las peticiones (error de CORS) antes de que lleguen a las rutas.
/* const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use((req, res, next) => {
  const { origin } = req.headers;

  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PATCH, PUT, DELETE, OPTIONS",
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  return next();
}); */
// This is the new corse used by the frontend,
// it allows all origins and methods, but you can restrict it to specific origins if needed.
//  this replaces the previous code that was commented out.
app.use(cors());
app.options(/.*/, cors());

app.use(express.json());

// Anota la petición en request.log antes de entrar a las rutas.
app.use(requestLogger);

const PORT = 3000;

mongoose
  .connect(
    NODE_ENV === "production"
      ? MONGODB_URI
      : "mongodb://localhost:27017/aroundb",
  )
  .then(() => {
    console.log("Base de datos conectada");
  })
  .catch(console.log);

app.get("/crash-test", () => {
  setTimeout(() => {
    throw new Error("El servidor va a caer");
  }, 0);
});

app.post("/signin", validateSignin, login);
app.post("/signup", validateSignup, createUser);

app.use(auth);

app.use(usersRouter);
app.use(cardsRouter);

app.use((req, res) =>
  res.status(404).json({ message: "Recurso solicitado no encontrado" }),
);

// Si una ruta llamó next(err), esta línea lo anota en error.log.
app.use(errorLogger);

app.use(errors());

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
