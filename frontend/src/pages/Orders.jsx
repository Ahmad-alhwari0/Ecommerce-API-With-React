import { useShop } from '../context/ShopContext';
import OrderTable from '../components/OrderTable';
export default function Orders() {
  return <><header><h1>Orders</h1></header><OrderTable orders={useShop().orders} /></>;
}
