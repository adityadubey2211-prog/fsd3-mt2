import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getItem, updateItem } from "../services/item.service";

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      const updated = await updateItem(id, { status });
      setItem(updated);
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <main className="page"><div className="error-message">{error}</div></main>;
  if (!item) return <main className="page"><p>Loading item details...</p></main>;

  return (
    <main className="page">
      <Link className="back-link" to="/browse">Back to Browse</Link>
      <article className="details-card">
        <div className="card-heading">
          <span className={`type-label type-${item.reportType.toLowerCase()}`}>{item.reportType}</span>
          <StatusBadge status={item.status} />
        </div>
        <h1>{item.itemName}</h1>
        <p className="description">{item.description}</p>
        <div className="details-grid">
          <Detail label="Category" value={item.category} />
          <Detail label="Location" value={item.location} />
          <Detail label="Report Date" value={new Date(item.reportDate).toLocaleDateString()} />
          <Detail label="Student" value={item.studentName} />
          <Detail label="Roll Number" value={item.rollNumber} />
          <Detail label="Contact Email" value={item.contactEmail} />
        </div>
        <div className="status-actions">
          <strong>Update status:</strong>
          <button onClick={() => changeStatus("Claimed")} disabled={item.status === "Claimed"}>Claimed</button>
          <button onClick={() => changeStatus("Returned")} disabled={item.status === "Returned"}>Returned</button>
          <button onClick={() => changeStatus("Open")} disabled={item.status === "Open"}>Open</button>
        </div>
      </article>
    </main>
  );
}

function Detail({ label, value }) {
  return <div><strong>{label}</strong><span>{value}</span></div>;
}

export default ItemDetails;
