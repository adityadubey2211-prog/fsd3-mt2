import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createItem } from "../services/item.service";

const initialForm = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: "",
  rollNumber: "",
  contactEmail: ""
};

function ItemForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await createItem(form);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}

      <div className="form-grid">
        <label>Item Name
          <input name="itemName" value={form.itemName} onChange={handleChange} required />
        </label>
        <label>Report Type
          <select name="reportType" value={form.reportType} onChange={handleChange}>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </label>
        <label>Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Electronics</option>
            <option>ID Card</option>
            <option>Books</option>
            <option>Bags</option>
            <option>Accessories</option>
            <option>Other</option>
          </select>
        </label>
        <label>Location
          <input name="location" value={form.location} onChange={handleChange} required />
        </label>
        <label>Report Date
          <input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required />
        </label>
        <label>Student Name
          <input name="studentName" value={form.studentName} onChange={handleChange} required />
        </label>
        <label>Roll Number
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required />
        </label>
        <label>Contact Email
          <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} required />
        </label>
      </div>

      <label>Description
        <textarea name="description" value={form.description} onChange={handleChange} required />
      </label>
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
}

export default ItemForm;
