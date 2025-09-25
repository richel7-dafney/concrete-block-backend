const express = require("express");
const router = express.Router();
const materialController = require("../controllers/materialcontroller");

router.post("/create", materialController.createMaterial);
router.get("/all", materialController.getAllMaterials);
router.get("/:id", materialController.getMaterialById);
router.put("/update/:id", materialController.updateMaterial);
router.delete("/delete/:id", materialController.deleteMaterial);

module.exports = router;