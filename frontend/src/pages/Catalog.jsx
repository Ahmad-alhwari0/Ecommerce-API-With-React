import { useState } from "react";
import { useShop, money } from "../context/ShopContext";
import ItemForm from "../components/ItemForm";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
export default function Catalog({ type }) {
  const shop = useShop();
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const isProduct = type === "products";
  const rows = shop[type].filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()),
  );
  const handleDelete = async (record) => {
    if (!window.confirm(`Delete ${record.name}?`)) return;
    try {
      await shop.remove(type, record.id);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };
  return (
    <>
      <header>
        <h1>{isProduct ? "Products" : "Categories"}</h1>
        <button className="primary" onClick={() => setEditing({})}>
          Add {isProduct ? "product" : "category"}
        </button>
      </header>
      <input className="search" placeholder="Search by name" aria-label="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
      {!rows.length && <p>Nothing here yet. Add one or change your search.</p>}
      <div className="grid">
        {rows.map((r) => (
          <article key={r.id}>
            <div className="thumb">{r.image_url ? <img src={r.image_url} alt={r.name} /> : r.name[0]}</div>
            <h3>{r.name}</h3>
            {isProduct ? (
              <>
                <p>{shop.categories.find((c) => c.id === r.category_id)?.name}</p>
                <p><b className="tag">{money(r.price)}</b>{" "}<span className={r.stock < 10 ? "low" : ""}>{r.stock} in stock</span></p>
              </>
            ) : <p>{shop.products.filter((p) => p.category_id === r.id).length} products</p>}
            <div className="row">
              <button onClick={() => setEditing(r)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(r)}>Delete</button>
            </div>
            {isProduct && <button type="button" className="primary add-cart" onClick={() => dispatch(addToCart(r))}>Add to Cart</button>}
          </article>
        ))}
      </div>
      {editing && <ItemForm type={type} record={editing} onClose={() => setEditing(null)} />}
    </>
  );
}
