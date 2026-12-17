
import { useState, useEffect } from "react";
import { money } from "../context/ShopContext";
import OrderTable from "../components/OrderTable";
import { api } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.dashboard();

        setStats(response.data.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard");
      }
    };

    fetchDashboard();
  }, []);

  if (error) return <p>{error}</p>;

  if (!stats) return <p>Loading...</p>;

  return (
    <>
      <header>
        <h1>Dashboard</h1>
      </header>

      <section className="receipt">
        <div>
          <p>Total revenue</p>
          <strong>{money(stats.revenue)}</strong>
        </div>

        <dl>
          <div>
            <dt>Customers</dt>
            <dd>{stats.users}</dd>
          </div>

          <div>
            <dt>Categories</dt>
            <dd>{stats.categories}</dd>
          </div>

          <div>
            <dt>Products</dt>
            <dd>{stats.products}</dd>
          </div>

          <div>
            <dt>Orders</dt>
            <dd>{stats.orders}</dd>
          </div>
        </dl>
      </section>

      <h2>Latest orders</h2>
      <OrderTable orders={stats.latest_orders} />
    </>
  );
}
