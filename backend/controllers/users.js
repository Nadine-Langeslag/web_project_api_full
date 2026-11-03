import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import secret from "../utils/config.js";

// Looks for all the Users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Looks for a spesific user using ID
const getUserbyId = async (req, res, next) => {
  try {
    const user = await User.findOne({
      _id: req.params.userId,
    }).orFail();

    res.json(user);
  } catch (error) {
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Usuario inválido",
      });
    }

    next(error);
  }
};

// Create user
const createUser = async (req, res, next) => {
  try {
    const { password, name, about, avatar } = req.body;
    // Se guarda siempre en minúsculas para que el login encuentre el mismo correo.
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        message: "La contraseña debe tener al menos 8 caracteres",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      about,
      avatar,
    });
    res.status(201).json({
      data: {
        _id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Se pasaron datos inválidos para crear un usuario",
      });
    }
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Este correo ya está registrado",
      });
    }
    next(error);
  }
};

// signin — pedir el JWT
const login = async (req, res, next) => {
  try {
    const { password } = req.body;
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    // strength: 2 ignora mayúsculas, así una cuenta vieja "Ana@mail.com"
    // también entra cuando el formulario envía "ana@mail.com".
    const user = await User.findOne({ email })
      .collation({ locale: "en", strength: 2 })
      .select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Email o contraseña incorrectos",
      });
    }

    const matches = await bcrypt.compare(String(password), user.password);

    if (!matches) {
      return res.status(401).json({
        message: "Email o contraseña incorrectos",
      });
    }

    /* const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("Falta JWT_SECRET en el archivo .env");
    } */
    const token = jwt.sign({ _id: String(user._id) }, secret, {
      expiresIn: "7d",
    });

    res.send({ token });
  } catch (error) {
    next(error);
  }
};

// Get the currently authenticated user
const getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    return res.json(user);
  } catch (error) {
    next(error);
  }
};

// update profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, about } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        about,
      },
      { new: true, runValidators: true },
    ).orFail();

    res.json(user);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Se pasaron datos inválidos para actualizar el usuario",
      });
    }
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }
    next(error);
  }
};

// update Avatar
const updateAvatar = async (req, res, next) => {
  try {
    const { avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        avatar,
      },
      { new: true, runValidators: true },
    ).orFail();

    res.json(user);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Se pasaron datos inválidos para actualizar el avatar",
      });
    }
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }
    next(error);
  }
};

export {
  getUsers,
  getUserbyId,
  createUser,
  login,
  getCurrentUser,
  updateProfile,
  updateAvatar,
};
