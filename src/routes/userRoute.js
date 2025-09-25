const express = require("express");

const router = express.Router();

const usercontroller = require("../controllers/usercontroller");

router.post("/create",usercontroller.CreateUser);
router.get("/all",usercontroller.getUsers);
router.get("/:id",usercontroller.getUserById )
router.put("/update/:id", usercontroller.updateUser);
router.delete("/delete/:id", usercontroller.deleteUser);

module.exports = router;
