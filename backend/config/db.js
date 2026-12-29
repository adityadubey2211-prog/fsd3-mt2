const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const connectDB = () => {
  try {
    const databasePath = process.env.SQLITE_DB_PATH || "./campus_lost_found.db";
    const resolvedPath = path.resolve(__dirname, "..", databasePath);
    const db = new DatabaseSync(resolvedPath);

    db.exec(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        itemName TEXT NOT NULL,
        description TEXT NOT NULL,
        reportType TEXT NOT NULL CHECK (reportType IN ('Lost', 'Found')),
        category TEXT NOT NULL CHECK (category IN ('Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other')),
        location TEXT NOT NULL,
        reportDate TEXT NOT NULL,
        studentName TEXT NOT NULL,
        rollNumber TEXT NOT NULL,
        contactEmail TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'Claimed', 'Returned')),
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      )
    `);

    console.log("SQLite connected");
    return db;
  } catch (error) {
    console.error("SQLite connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
