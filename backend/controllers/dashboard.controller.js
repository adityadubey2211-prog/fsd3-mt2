const Item = require("../models/Item");

exports.getDashboard = async (req, res) => {
  try {
    const total = Item.countDocuments();
    const lost = Item.countDocuments({ reportType: "Lost" });
    const found = Item.countDocuments({ reportType: "Found" });
    const open = Item.countDocuments({ status: "Open" });
    const returned = Item.countDocuments({ status: "Returned" });
    res.json({ total, lost, found, open, returned });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
