import { useState } from "react";
import { useShop } from "../context/ShopContext";
export default function ItemForm({ type, record, onClose }) {
  const { categories, save } = useShop();
  const [preview, setPreview] = useState(record.image_url);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await save(type, e.currentTarget, record.id);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="overlay">
      <form className="panel" onSubmit={submit}>
        <h2>
          {record.id ? "Edit" : "Add"}{" "}
          {type === "products" ? "product" : "category"}
        </h2>
        <label>
          Name
          <input name="name" defaultValue={record.name} required />
        </label>
        {type === "products" && (
          <>
            <label>
              Category
              <select
                name="category_id"
                defaultValue={record.category_id}
                required
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Price
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                defaultValue={record.price}
                required
              />
            </label>
            <label>
              Stock
              <input
                name="stock"
                type="number"
                min="0"
                defaultValue={record.stock}
                required
              />
            </label>
            <label>
              Description
              <textarea name="description" defaultValue={record.description} />
            </label>
          </>
        )}
        <label>
          Image
          <input
            name="image"
            type="file"
            accept="image/*"
            onChange={(e) =>
              e.target.files[0] &&
              setPreview(URL.createObjectURL(e.target.files[0]))
            }
          />
        </label>
        {preview && <img className="preview" src={preview} alt="Selected" />}
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="row">
          <button className="primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
