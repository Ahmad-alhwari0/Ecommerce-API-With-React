import { useShop } from '../context/ShopContext';
import OrderTable from '../components/OrderTable';
export default function Customers() {
  const { users, orders } = useShop();
  return (
    <><header><h1>Customers</h1></header>
      {users.map((u) => (
        <details key={u.id}><summary><b>{u.name}</b> <span>{u.email}</span></summary>
          <OrderTable orders={orders.filter((o) => o.user_id === u.id)} /></details>
      ))}
    </>
  );
}
