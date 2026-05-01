const Lead = require("./lead.model");

// CREATE LEAD (Public)
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      message,
    });

    if (process.env.GOOGLE_SHEET_WEB_APP_URL && process.env.GOOGLE_SHEET_SECRET) {
      try {
        await fetch(process.env.GOOGLE_SHEET_WEB_APP_URL, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            secret: process.env.GOOGLE_SHEET_SECRET,
            name: lead.name,
            email: lead.email,
            phone: lead.phone || "",
            message: lead.message,
            createdAt: lead.createdAt,
          }),
        });
      } catch (sheetError) {
        console.error("Google Sheet insert failed:", sheetError.message);
      }
    }

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

// GET ALL LEADS (Admin)
exports.getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch leads",
      error: error.message,
    });
  }
};

// DELETE LEAD (Admin)
exports.deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete lead",
      error: error.message,
    });
  }
};