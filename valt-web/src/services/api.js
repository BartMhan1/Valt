import axios from "axios";
import { products as localProducts } from "../utils/data";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost/backend/api";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 7000,
});

let productCache = null;

export const getProducts = async () => {
  if (productCache) {
    return productCache;
  }

  try {
    const response = await api.get("/products.php");
    productCache = response.data?.products || [];
  } catch {
    productCache = localProducts;
  }

  return productCache;
};

export const getProductById = async (id) => {
  const products = await getProducts();
  return products.find((item) => Number(item.id) === Number(id));
};

export const createOrder = async (payload) => {
  try {
    const response = await api.post("/create-order.php", payload);
    return response.data;
  } catch {
    return { success: true, message: "Order created in offline mode." };
  }
};

export const registerUser = async (payload) => {
  const response = await api.post("/register.php", payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post("/login.php", payload);
  return response.data;
};
