const express = require("express");

const router = express.Router();

const machineController = require("../controllers/machinecontroller");

router.post("/create", machineController.createMachine);
router.get("/all", machineController.getAllMachines);
router.get("/:id", machineController.getMachineById);
router.put("/update/:id", machineController.updateMachine);
router.delete("/delete/:id", machineController.deleteMachine);

module.exports = router;
