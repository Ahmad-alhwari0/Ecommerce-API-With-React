import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Catalog from './pages/Catalog';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <ShopProvider><BrowserRouter><Routes>
    <Route element={<Layout />}>
      <Route index element={<Dashboard />} />
      <Route path="products" element={<Catalog key="p" type="products" />} />
      <Route path="categories" element={<Catalog key="c" type="categories" />} />
      <Route path="customers" element={<Customers />} />
      <Route path="orders" element={<Orders />} />
      <Route path="orders/:id" element={<OrderDetails />} />
      <Route path="*" element={<p>Page not found.</p>} />
    </Route>
  </Routes></BrowserRouter></ShopProvider>
);
