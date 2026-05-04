const Contact = require("./contact.model");

// CREATE
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create contact",
      error: error.message,
    });
  }
};

// GET ALL (ADMIN)
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ order: 1 });

    res.json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });
  }
};

// GET PUBLIC
exports.getPublicContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ isVisible: true }).sort({ order: 1 });

    res.json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });
  }
};

// GET FEATURED (MAX 4)
exports.getFeaturedContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({
      isVisible: true,
      isFeatured: true,
    })
      .sort({ order: 1 })
      .limit(4);

    res.json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch featured contacts",
    });
  }
};

// UPDATE
exports.updateContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Contact updated successfully",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update contact",
    });
  }
};

// DELETE
exports.deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Contact deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete contact",
    });
  }
};

// UPDATE ORDER (SWAP)
exports.updateContactOrder = async (req, res) => {
  try {
    const { order } = req.body;

    const total = await Contact.countDocuments();

    let newOrder = Number(order);

    if (!newOrder || newOrder < 1) newOrder = 1;
    if (newOrder > total) newOrder = total;

    const current = await Contact.findById(req.params.id);

    if (!current) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    const oldOrder = current.order;

    const target = await Contact.findOne({
      order: newOrder,
      _id: { $ne: current._id },
    });

    current.order = newOrder;
    await current.save();

    if (target) {
      target.order = oldOrder;
      await target.save();
    }

    const contacts = await Contact.find().sort({ order: 1 });

    res.json({
      success: true,
      message: "Order updated successfully",
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order",
      error: error.message,
    });
  }
};