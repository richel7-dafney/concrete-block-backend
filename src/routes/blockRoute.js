const express = require("express");
const router = express.Router();

const blockController = require("../controllers/blockcontroller");

router.post("/create",blockController.createBlock);
router.get("/all", blockController.getAllBlocks);
router.get("/:id", blockController.getBlockById);
router.put("/update/:id", blockController.updateBlock);
router.delete("/delete/:id", blockController.deleteBlock);
module.exports = router;