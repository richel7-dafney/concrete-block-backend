const express = require("express");
const router = express.Router();
const productionRunController =  require("../controllers/productionRuncontroller");


// Create a new production run
router.post("/create", productionRunController.createProductionRun);

// Get all production runs
router.get("/all", productionRunController.getAllProductionRuns);

// Get a production run by ID
router.get("/:id", productionRunController.getProductionRunById);

// Update a production run by ID
router.put("/update/:id", productionRunController.updateProductionRun);

// Delete a production run by ID
router.delete("/delete/:id", productionRunController.deleteProductionRun);

module.exports = router;
