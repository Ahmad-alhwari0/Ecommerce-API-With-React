import { useShop, money } from '../context/ShopContext';
import OrderTable from '../components/OrderTable';
export default function Dashboard() {
  const { users, categories, products, orders } = useShop(); // TODO: api.dashboard()
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const latest = [...orders].sort((a, b) => b.id - a.id).slice(0, 5);
  return (
    <>
      <header><h1>Dashboard</h1></header>
      <section className="receipt">
        <div><p>Total revenue</p><strong>{money(revenue)}</strong></div>
        <dl>{[['Customers', users], ['Categories', categories], ['Products', products], ['Orders', orders]].map(([label, list]) =>
          <div key={label}><dt>{label}</dt><dd>{list.length}</dd></div>)}</dl>
      </section>
      <h2>Latest orders</h2>
      <OrderTable orders={latest} />
    </>
  );
}
