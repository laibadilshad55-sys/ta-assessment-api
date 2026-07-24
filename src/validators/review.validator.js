const { body, validationResult } = require("express-validator");

const reviewValidation = [
  body("score")
    .notEmpty()
    .withMessage("Score is required.")
    .isInt({ min: 0, max: 100 })
    .withMessage("Score must be between 0 and 100."),

  body("decision")
    .notEmpty()
    .withMessage("Decision is required.")
    .isIn(["accepted", "rejected"])
    .withMessage("Decision must be either accepted or rejected."),

  body("feedback")
    .optional()
    .isString()
    .withMessage("Feedback must be text."),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = {};

    errors.array().forEach((error) => {
      formattedErrors[error.path] = error.msg;
    });

    return res.status(400).json({
      success: false,
      status: 400,
      message: "Validation failed.",
      errors: formattedErrors,
    });
  }

  next();
};

module.exports = {
  reviewValidation,
  validate,
};