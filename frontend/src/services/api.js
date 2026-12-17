// Ready to use. Nothing imports this yet: call these from context/ShopContext.jsx.
import axios from "axios";
const http = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { Accept: "application/json" },
});

const crud = (path) => ({
  list: (params) => http.get(path, { params }), // res.data.data, res.data.meta
  get: (id) => http.get(`${path}/${id}`),
  create: (body) => http.post(path, body), // FormData works for uploads
  update: (id, body) => {
    if (body instanceof FormData) {
      body.append("_method", "PUT");
      return http.post(`${path}/${id}`, body);
    }
    return http.put(`${path}/${id}`, body);
  },
  remove: (id) => http.delete(`${path}/${id}`),
});

export const api = {
  users: crud("/users"),
  categories: crud("/categories"),
  products: crud("/products"),
  orders: crud("/orders"),
  orderItems: crud("/order-items"),
  dashboard: () => http.get("/dashboard"),
};
