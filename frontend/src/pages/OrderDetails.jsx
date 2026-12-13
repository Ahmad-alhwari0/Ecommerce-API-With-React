import { Link, useParams } from 'react-router-dom';
import { useShop, money } from '../context/ShopContext';
export default function OrderDetails() {
  const { id } = useParams();
  const order = useShop().orders.find((o) => o.id === Number(id));
  if (!order) return <p>Order not found. <Link to="/orders">Back to orders</Link></p>;
  return (
    <><header><h1>Order #{order.id}</h1><Link to="/orders">Back to orders</Link></header>
      <p>{order.customer}, {order.created_at} <span className={`status ${order.status}`}>{order.status}</span></p>
      <div className="scroll"><table>
        <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th></tr></thead>
        <tbody>{order.items.map((i) => <tr key={i.id}><td>{i.product}</td><td>{money(i.price)}</td><td>{i.quantity}</td><td>{money(i.price * i.quantity)}</td></tr>)}</tbody>
        <tfoot><tr><th colSpan="3">Total</th><th>{money(order.total)}</th></tr></tfoot>
      </table></div>
    </>
  );
}
