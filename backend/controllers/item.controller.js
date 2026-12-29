const Item = require("../models/Item");

const isValidObjectId = (id) =>
  require("mongoose").Types.ObjectId.isValid(id);

exports.createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, status: "Open" });
    res.status(201).json(item);
  } catch (error) {
    res.status(error.name === "ValidationError" ? 400 : 500).json({
      message: error.message
    });
  }
};

exports.getItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.reportType) filter.reportType = req.query.reportType;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) {
      filter.itemName = { $regex: req.query.search, $options: "i" };
    }
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Item not found" });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Item not found" });
    }
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(error.name === "ValidationError" ? 400 : 500).json({
      message: error.message
    });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Item not found" });
    }
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
