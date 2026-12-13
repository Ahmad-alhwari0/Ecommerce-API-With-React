import { createContext, useContext, useState } from 'react';
const Ctx = createContext();
export const useShop = () => useContext(Ctx);
export const money = (n) => `$${Number(n).toFixed(2)}`;

// SAMPLE DATA, shaped like the API resources. Replace with api calls.
const seed = {
  categories: [{ id: 1, name: 'Coffee' }, { id: 2, name: 'Ceramics' }, { id: 3, name: 'Stationery' }],
  products: [
    { id: 1, name: 'Cardamom Blend', price: 12.5, stock: 40, category_id: 1 },
    { id: 2, name: 'Stoneware Mug', price: 18, stock: 4, category_id: 2 },
    { id: 3, name: 'Linen Notebook', price: 9, stock: 65, category_id: 3 },
    { id: 4, name: 'Pour-over Set', price: 34, stock: 12, category_id: 2 },
  ],
  users: [{ id: 1, name: 'Lina Haddad', email: 'lina@example.com' }, { id: 2, name: 'Omar Nasser', email: 'omar@example.com' }],
};
const item = (id, product, price, quantity) => ({ id, product, price, quantity });
const orders = [
  { id: 1001, user_id: 1, status: 'paid', created_at: '2026-12-10', items: [item(1, 'Cardamom Blend', 12.5, 2), item(2, 'Stoneware Mug', 18, 1)] },
  { id: 1002, user_id: 2, status: 'pending', created_at: '2026-12-12', items: [item(3, 'Pour-over Set', 34, 1), item(4, 'Linen Notebook', 9, 3)] },
].map((o) => ({ ...o, customer: seed.users.find((u) => u.id === o.user_id).name, total: o.items.reduce((s, i) => s + i.price * i.quantity, 0) }));

export function ShopProvider({ children }) {
  const [data, setData] = useState({ ...seed, orders });

  // TODO: const body = new FormData(form); await api[type].create(body) or .update(id, body), then refetch
  const save = (type, form, id) => {
    const values = Object.fromEntries(new FormData(form));
    const file = values.image; delete values.image;
    if (file?.size) values.image_url = URL.createObjectURL(file);
    ['price', 'stock', 'category_id'].forEach((k) => k in values && (values[k] = Number(values[k])));
    setData((d) => ({ ...d, [type]: id
      ? d[type].map((r) => (r.id === id ? { ...r, ...values } : r))
      : [{ ...values, id: Date.now() }, ...d[type]] }));
  };
  // TODO: await api[type].remove(id)
  const remove = (type, id) => setData((d) => ({ ...d,
    [type]: d[type].filter((r) => r.id !== id),
    ...(type === 'categories' && { products: d.products.filter((p) => p.category_id !== id) }),
  }));

  return <Ctx.Provider value={{ ...data, save, remove }}>{children}</Ctx.Provider>;
}
