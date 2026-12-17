import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/cartSlice';
const links = [['/', 'Dashboard'], ['/products', 'Products'], ['/categories', 'Categories'], ['/customers', 'Customers'], ['/orders', 'Orders'], ['/cart', 'Cart']];
export default function Layout() {
  const count = useSelector(selectCartCount);
  return (
    <div className="shell">
      <aside><strong className="brand">Stockroom</strong>
        <nav>{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
      </aside>
      <main>
        <header className="cart-header"><NavLink to="/cart" className="cart-link">Shopping Cart <span className="cart-count">{count}</span></NavLink></header>
        <Outlet />
      </main>
    </div>
  );
}
