import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { money } from '../context/ShopContext';
import { selectCartItems, selectCartCount, selectCartTotal, increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';

export default function Cart() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <>
      <header><h1>Shopping Cart</h1><Link to="/products">Continue shopping</Link></header>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <div className="scroll"><table>
          <thead><tr><th>Product</th><th>Unit price</th><th>Quantity</th><th>Subtotal</th><th>Action</th></tr></thead>
          <tbody>{items.map(item => (
            <tr key={item.id}>
              <td><div className="cart-product"><div className="cart-thumb">{item.image_url ? <img src={item.image_url} alt={item.name} /> : item.name[0]}</div><b>{item.name}</b></div></td>
              <td>{money(item.price)}</td>
              <td><div className="cart-quantity">
                <button type="button" aria-label={`Decrease ${item.name}`} disabled={item.quantity <= 1} onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                <span>{item.quantity}</span>
                <button type="button" aria-label={`Increase ${item.name}`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              </div></td>
              <td>{money(item.price * item.quantity)}</td>
              <td><button className="danger" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
      <section className="cart-summary"><div>Total items: <b>{count}</b></div><h2>Total: {money(total)}</h2></section>
    </>
  );
}
