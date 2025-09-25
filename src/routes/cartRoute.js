const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cartcontroller");


router.post("/create", cartController.createCart);
router.get("/user/:userId", cartController.getCartByUser);
router.get("/:id", cartController.getCartById);
router.put("/update/:id", cartController.updateCart);
router.delete("/delete/:id", cartController.deleteCart);

module.exports = router;
