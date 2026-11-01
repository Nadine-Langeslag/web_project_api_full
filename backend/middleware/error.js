/* import { errors } from "celebrate"; */

const errorHandler = (err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    message: "Ha ocurrido un error en el servidor",
  });
};

export default errorHandler;
