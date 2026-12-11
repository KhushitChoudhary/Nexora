import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});



API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


export const getProducts = async () => {
    const response = await API.get("/products");
    return response.data;
};


export const getProductById = async (id) => {
    const response = await API.get(`/products/${id}`);
    return response.data;
}


export const deleteProduct = async (id) => {
    const response = await API.delete(`/products/${id}`);
    return response.data;
}


export const addProduct = async (productData) => {
    const response = await API.post("/products", productData);
    return response.data;
};


export const updateProduct = async (id, productData) => {
    const response = await API.put(`/products/${id}`, productData);
    return response.data;
};




export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};


export const loginUser = async (userData) => {
    const response = await API.post("/auth/login", userData);
    return response.data;
};


export const getProfile = async() => {
    const response = await API.get("/auth/profile");
    return response.data;
};


export const updateProfile = async (userData) => {
    const response = await API.put("/auth/profile", userData);
    return response.data;
};

export const changePassword = async (passwordData) => {
    const response = await API.put("/auth/change-password",passwordData);
    return response.data;
};


export const createOrder = async (orderData) => {
    const response = await API.post("/orders", orderData);
    return response.data;
};


export const getMyOrders = async () => {
    const response = await API.get("/orders/my-orders");
    return response.data;
};



export const getAllOrders = async () => {
    const response = await API.get("/orders/all-orders");
    return response.data;
};

export const updateOrderStatus = async (id, status) => {
    const response = await API.put(`/orders/${id}/status`, { status });
    return response.data;
};




export const createPayment = async (orderData) => {
  const { data } = await API.post(
    "/orders/create-payment",
    orderData
  );

  return data;
};
export const checkPaymentStatus = async (orderId) => {
  const response = await API.get(
    `/orders/payment-status/${orderId}`
  );

  return response.data;
};

export default API;