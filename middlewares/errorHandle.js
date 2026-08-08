function errorHandleMiddleware(err, req, res, next) {
  console.log(`Error: ${err.stack}`);
  res.status(500).send("Loi server: Vui long thu lai sau");
}

module.exports = errorHandleMiddleware;
