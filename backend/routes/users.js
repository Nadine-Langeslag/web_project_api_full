import { Router } from "express";
import {
  getUsers,
  getUserbyId,
  getCurrentUser,
  updateProfile,
  updateAvatar,
} from "../controllers/users.js";
import {
  validateUserId,
  validateProfile,
  validateAvatar,
} from "../middleware/validations.js";

const userRouter = Router();

userRouter.get("/users", getUsers);
userRouter.get("/users/me", getCurrentUser);
userRouter.get("/users/:userId", validateUserId, getUserbyId);
userRouter.patch("/users/me", validateProfile, updateProfile);
userRouter.patch("/users/me/avatar", validateAvatar, updateAvatar);

export default userRouter;
