import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const loadItems = () => {
    getItems({ search, reportType, category })
      .then(setItems)
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadItems();
  }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <h1>Browse Items</h1>
      {error && <div className="error-message">{error}</div>}
      <div className="filters">
        <input
          type="search"
          placeholder="Search by item name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={reportType} onChange={(event) => setReportType(event.target.value)}>
          <option value="">All Types</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All Categories</option>
          <option>Electronics</option>
          <option>ID Card</option>
          <option>Books</option>
          <option>Bags</option>
          <option>Accessories</option>
          <option>Other</option>
        </select>
      </div>
      <ItemList items={items} onDelete={handleDelete} />
    </main>
  );
}

export default BrowseItems;
