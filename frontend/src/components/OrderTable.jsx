import { Link } from 'react-router-dom';
import { money } from '../context/ShopContext';
export default function OrderTable({ orders }) {
  if (!orders.length) return <p>No orders yet.</p>;
  return (
    <div className="scroll"><table>
      <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
      <tbody>{orders.map((o) => (
        <tr key={o.id}><td><Link to={`/orders/${o.id}`}>#{o.id}</Link></td><td>{o.customer}</td><td>{o.created_at}</td>
          <td><span className={`status ${o.status}`}>{o.status}</span></td><td>{money(o.total)}</td></tr>
      ))}</tbody>
    </table></div>
  );
}