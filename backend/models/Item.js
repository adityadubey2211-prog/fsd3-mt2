const connectDB = require("../config/db");

const db = connectDB();

const normalizeItem = (row) => {
  if (!row) return null;
  return { ...row, _id: String(row.id) };
};

const validateItem = (item, requireAll = true) => {
  const fields = [
    "itemName", "description", "reportType", "category", "location",
    "reportDate", "studentName", "rollNumber", "contactEmail"
  ];

  if (requireAll) {
    for (const field of fields) {
      if (!item[field] || String(item[field]).trim() === "") {
        throw new Error(`${field} is required`);
      }
    }
  }

  if (item.reportType && !["Lost", "Found"].includes(item.reportType)) {
    throw new Error("reportType must be Lost or Found");
  }
  if (item.category && !["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].includes(item.category)) {
    throw new Error("Invalid category");
  }
  if (item.status && !["Open", "Claimed", "Returned"].includes(item.status)) {
    throw new Error("Invalid status");
  }
  if (item.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.contactEmail)) {
    throw new Error("Please enter a valid email");
  }
};

const Item = {
  create(data) {
    validateItem(data);
    const now = new Date().toISOString();
    const statement = db.prepare(`
      INSERT INTO items (
        itemName, description, reportType, category, location, reportDate,
        studentName, rollNumber, contactEmail, status, createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Open', ?, ?)
    `);
    const result = statement.run(
      data.itemName.trim(), data.description.trim(), data.reportType,
      data.category, data.location.trim(), data.reportDate,
      data.studentName.trim(), data.rollNumber.trim(),
      data.contactEmail.trim().toLowerCase(), now, now
    );
    return normalizeItem(db.prepare("SELECT * FROM items WHERE id = ?").get(result.lastInsertRowid));
  },

  find(filters = {}) {
    const where = [];
    const values = [];
    if (filters.reportType) {
      where.push("reportType = ?");
      values.push(filters.reportType);
    }
    if (filters.category) {
      where.push("category = ?");
      values.push(filters.category);
    }
    if (filters.search) {
      where.push("itemName LIKE ?");
      values.push(`%${filters.search}%`);
    }
    const sql = `SELECT * FROM items${where.length ? ` WHERE ${where.join(" AND ")}` : ""} ORDER BY createdAt DESC`;
    return db.prepare(sql).all(...values).map(normalizeItem);
  },

  findById(id) {
    return normalizeItem(db.prepare("SELECT * FROM items WHERE id = ?").get(id));
  },

  updateById(id, data) {
    validateItem(data, false);
    const allowed = [
      "itemName", "description", "reportType", "category", "location",
      "reportDate", "studentName", "rollNumber", "contactEmail", "status"
    ];
    const entries = Object.entries(data).filter(([key]) => allowed.includes(key));
    if (entries.length === 0) return this.findById(id);

    const assignments = entries.map(([key]) => `${key} = ?`).join(", ");
    const values = entries.map(([key, value]) => {
      if (key === "contactEmail") return String(value).trim().toLowerCase();
      if (typeof value === "string") return value.trim();
      return value;
    });
    values.push(new Date().toISOString(), Number(id));

    const result = db.prepare(`UPDATE items SET ${assignments}, updatedAt = ? WHERE id = ?`).run(...values);
    return result.changes ? this.findById(id) : null;
  },

  deleteById(id) {
    const result = db.prepare("DELETE FROM items WHERE id = ?").run(id);
    return result.changes > 0;
  },

  countDocuments(filter = {}) {
    const where = [];
    const values = [];
    if (filter.reportType) {
      where.push("reportType = ?");
      values.push(filter.reportType);
    }
    if (filter.status) {
      where.push("status = ?");
      values.push(filter.status);
    }
    const sql = `SELECT COUNT(*) AS count FROM items${where.length ? ` WHERE ${where.join(" AND ")}` : ""}`;
    return db.prepare(sql).get(...values).count;
  }
};

module.exports = Item;
