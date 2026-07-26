"use strict";

const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

exports.resizeImage = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  const tempFilePath = req.file.path;

  try {
    const uploadDir = path.join(__dirname, "..", "uploads");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, {
        recursive: true,
      });
    }

    const filename = `resized-${Date.now()}.jpg`;

    const finalPath = path.join(uploadDir, filename);

    await sharp(tempFilePath)
      .resize(800, 800, {
        fit: "inside",
      })

      .jpeg({
        quality: 80,
      })

      .toFile(finalPath);

    req.file.processedFilename = filename;

    fs.unlink(tempFilePath, (err) => {
      if (err) {
        console.log(err);
      }
    });

    next();
  } catch (error) {
    fs.unlink(tempFilePath, (err) => {
      if (err) {
        console.log(err);
      }
    });

    next(error);
  }
};
