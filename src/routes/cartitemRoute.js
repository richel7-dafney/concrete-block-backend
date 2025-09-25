const express = require("express");
const router = express.Router();
const cartItemController = require("../controllers/cartitemcontroller");

// CartItem routes
router.post("/add", cartItemController.addItemToCart);
router.get("/cart/:cartId", cartItemController.getItemsByCart);
router.put("/update/:id", cartItemController.updateCartItem);
router.delete("/delete/:id", cartItemController.deleteCartItem);

module.exports = router;
