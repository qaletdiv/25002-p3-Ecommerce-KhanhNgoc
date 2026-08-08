const { validationResult } = require("express-validator");

const handleValidationError = (req, res, next) => {
  const errors = validationResult(req);
  console.log(errors.array);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array() });
  }

  next();
};

module.exports = handleValidationError;
