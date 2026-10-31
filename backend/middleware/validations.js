import { celebrate, Joi } from "celebrate";
import validator from "validator";

// POST /api/signup: email, password
const validateSignup = celebrate({
  body: Joi.object().keys({
    // email() exige un correo con forma válida.
    email: Joi.string().required().email(),

    password: Joi.string().required().min(8),
  }),
});

// POST /api/signin: email and password, both required.
const validateSignin = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required(),
  }),
});

// PATCH /users/me

const validateProfile = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    about: Joi.string().required().min(2).max(30),
  }),
});

// :UserId
const validateUserId = celebrate({
  params: Joi.object().keys({
    userId: Joi.string().hex().length(24).required(),
  }),
});

// PATCH /users/me/avatar
const validateAvatar = celebrate({
  body: Joi.object().keys({
    avatar: Joi.string()
      .required()
      .custom((value, helpers) => {
        if (validator.isURL(value)) {
          return value;
        }

        return helpers.error("string.uri");
      }),
  }),
});

// POST /cards
const validateCard = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required(),
    link: Joi.string()
      .required()
      .custom((value, helpers) => {
        if (validator.isURL(value)) {
          return value;
        }

        return helpers.error("string.uri");
      }),
  }),
});

const validateCardId = celebrate({
  params: Joi.object().keys({
    cardId: Joi.string().hex().length(24).required(),
  }),
});

export {
  validateSignup,
  validateSignin,
  validateProfile,
  validateUserId,
  validateAvatar,
  validateCard,
  validateCardId,
};
