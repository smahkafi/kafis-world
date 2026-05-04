const express = require("express");
const {
  createContact,
  getAllContacts,
  getPublicContacts,
  getFeaturedContacts,
  updateContact,
  deleteContact,
  updateContactOrder,
} = require("./contact.controller");

const router = express.Router();

// CREATE
router.post("/", createContact);

// PUBLIC
router.get("/public", getPublicContacts);
router.get("/public/featured", getFeaturedContacts);

// ADMIN
router.get("/", getAllContacts);

// ORDER
router.patch("/:id/order", updateContactOrder);

// UPDATE / DELETE
router.patch("/:id", updateContact);
router.delete("/:id", deleteContact);

module.exports = router;