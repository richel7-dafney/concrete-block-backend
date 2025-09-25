const express = require("express");

const router = express.Router();

const orderItemController = require("../controllers/orderitemcontroller");

router.post("/create", orderItemController.createOrderItem);
router.get("/all", orderItemController.getAllOrderItems);
router.get("/:id", orderItemController.getOrderItemById);
router.put("/update/:id", orderItemController.updateOrderItem);
router.delete("/delete/:id", orderItemController.deleteOrderItem);

module.exports = router;