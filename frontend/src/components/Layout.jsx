import { NavLink, Outlet } from 'react-router-dom';
const links = [['/', 'Dashboard'], ['/products', 'Products'], ['/categories', 'Categories'], ['/customers', 'Customers'], ['/orders', 'Orders']];
export default function Layout() {
  return (
    <div className="shell">
      <aside><strong className="brand">Stockroom</strong>
        <nav>{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
      </aside>
      <main><Outlet /></main>
    </div>
  );
}
