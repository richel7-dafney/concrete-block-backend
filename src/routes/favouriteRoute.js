const express = require("express");

const router = express.Router();

const favouriteController = require("../controllers/favouritecontroller");

router.post("/create", favouriteController.createFavourite);
router.get("/all", favouriteController.getAllFavourites);
router.get("/:id", favouriteController.getFavouriteById);
router.delete("/delete/:id", favouriteController.deleteFavourite);

module.exports = router;