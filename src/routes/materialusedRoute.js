const express = require("express");

const router = express.Router();

const materialUsedController = require("../controllers/materialusedcontroller");

router.post("/create", materialUsedController.createMaterialUsed);
router.get("/all", materialUsedController.getAllMaterialUsed);
router.get("/:id", materialUsedController.getMaterialUsedById);
router.put("/update/:id", materialUsedController.updateMaterialUsed);
router.delete("/delete/:id", materialUsedController.deleteMaterialUsed);

module.exports = router;