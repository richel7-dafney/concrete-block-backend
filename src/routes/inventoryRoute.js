const express = require("express");

const router = express.Router();

const inventoryController = require("../controllers/inventorycontroller");

router.post("/create", inventoryController.createInventory);
router.get("/all", inventoryController.getAllInventory);
router.get("/:id", inventoryController.getInventoryById);
router.put("/update/:id", inventoryController.updateInventory);
router.delete("/delete/:id", inventoryController.deleteInventory);

module.exports = router;
