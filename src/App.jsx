import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Deals from "./pages/Deals";
import ProductDetail from "./pages/ProductDetail";
import MyOrders from "./pages/MyOrders";
import OrderDetail from "./pages/OrderDetail";
import Cart from "./pages/Cart";
import Account from "./pages/Account";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
