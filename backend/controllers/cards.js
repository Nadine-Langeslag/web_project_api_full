import Card from "../models/card.js";

// Looks for all the cards
const getCards = async (req, res, next) => {
  try {
    const cards = await Card.find();
    res.json(cards);
  } catch (error) {
    next(error);
  }
};

// Create a card
const createCard = async (req, res, next) => {
  try {
    const { name, link } = req.body;
    const card = await Card.create({ name, link, owner: req.user._id });
    res.status(201).json(card);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "No se pudo crear la tarjeta. Revisa los datos enviados.",
      });
    }
    return next(error);
  }
};

// Delete card
const deleteCard = async (req, res, next) => {
  try {
    const card = await Card.findById(req.params.cardId).orFail();

    if (String(card.owner) !== String(req.user._id)) {
      return res.status(403).json({
        message: "No puedes eliminar una tarjeta que no creaste",
      });
    }

    await card.deleteOne();
    res.json({ message: "Tarjeta eliminada", card });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "El id no es válido",
      });
    }
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Tarjeta no encontrada",
      });
    }
    return next(error);
  }
};

// Like cards
const likeCard = async (req, res, next) => {
  try {
    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { $addToSet: { likes: req.user._id } },
      { new: true },
    ).orFail();

    res.json(card);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "El id no es válido",
      });
    }
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Tarjeta no encontrada",
      });
    }
    return next(error);
  }
};

// Dislike cards
const dislikeCard = async (req, res, next) => {
  try {
    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { $pull: { likes: req.user._id } },
      { new: true },
    ).orFail();

    res.json(card);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "El id no es válido",
      });
    }
    if (error.name === "DocumentNotFoundError") {
      return res.status(404).json({
        message: "Tarjeta no encontrada",
      });
    }
    return next(error);
  }
};

export { getCards, createCard, deleteCard, likeCard, dislikeCard };
