const express = require("express");
const { getUsers, createUser, deleteUser,updateUser,recheckUser,pcaUsesr } = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);

router.post("/", createUser);

router.put("/:id",  updateUser);

router.delete("/:id",deleteUser) ;

router.put("/updatedstatus/:id",recheckUser)

router.get("/updatedfilter/:id",pcaUsesr)

module.exports = router;