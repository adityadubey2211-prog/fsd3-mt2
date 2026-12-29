import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ItemList({ items, onDelete }) {
  if (items.length === 0) {
    return <div className="empty-state">No item reports found.</div>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="card-heading">
            <span className={`type-label type-${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
          <div className="card-meta">
            <span><strong>Category:</strong> {item.category}</span>
            <span><strong>Location:</strong> {item.location}</span>
          </div>
          <div className="card-actions">
            <Link className="secondary-button" to={`/items/${item._id}`}>View Details</Link>
            <button className="delete-button" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
