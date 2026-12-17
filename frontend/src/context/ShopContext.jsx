import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";
const Ctx = createContext();
export const useShop = () => useContext(Ctx);
export const money = (n) => `$${Number(n).toFixed(2)}`;

async function fetchAll(resource) {
  const first = await resource.list({ page: 1 });

  const records = [...first.data.data];

  const lastPage = first.data.meta.last_page;

  for (let page = 2; page <= lastPage; page++) {
    const response = await resource.list({ page });

    records.push(...response.data.data);
  }

  return records;
}

export function ShopProvider({ children }) {
  const [data, setData] = useState({
    categories: [],
    products: [],
    users: [],
    orders: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setError(null);

      const [categories, products, users, orders] = await Promise.all([
        fetchAll(api.categories),
        fetchAll(api.products),
        fetchAll(api.users),
        fetchAll(api.orders),
      ]);

      setData({
        categories,
        products,
        users,
        orders,
      });
    } catch (err) {
      console.error(err);
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // TODO: const body = new FormData(form); await api[type].create(body) or .update(id, body), then refetch
  const save = async (type, form, id) => {
    const body = new FormData(form);

    const image = body.get("image");

    if (image instanceof File && image.size === 0) {
      body.delete("image");
    }

    if (id) {
      await api[type].update(id, body);
    } else {
      await api[type].create(body);
    }

    await fetchData();
  };

  const remove = async (type, id) => {
    await api[type].remove(id);

    await fetchData();
  };
  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <Ctx.Provider value={{ ...data, save, remove }}>{children}</Ctx.Provider>
  );
}
