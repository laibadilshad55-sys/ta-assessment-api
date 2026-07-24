const { body, validationResult } = require("express-validator");

const submitValidation = [
  body("token")
    .notEmpty()
    .withMessage("Private token is required."),

  body("work_link")
    .notEmpty()
    .withMessage("Work link is required.")
    .isURL()
    .withMessage("Work link must be a valid URL."),

  body("time_taken")
    .notEmpty()
    .withMessage("Time taken is required."),

  body("notes")
    .optional(),

  body("challenges")
    .optional(),

  body("file_reference")
    .optional(),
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
  submitValidation,
  validate,
};