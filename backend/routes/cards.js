import { Router } from "express";
import {
  getCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
} from "../controllers/cards.js";
import { validateCard, validateCardId } from "../middleware/validations.js";

const cardRouter = Router();

cardRouter.get("/cards", getCards);
cardRouter.post("/cards", validateCard, createCard);
cardRouter.delete("/cards/:cardId", validateCardId, deleteCard);
cardRouter.put("/cards/:cardId/likes", validateCardId, likeCard);
cardRouter.delete("/cards/:cardId/likes", validateCardId, dislikeCard);

export default cardRouter;
