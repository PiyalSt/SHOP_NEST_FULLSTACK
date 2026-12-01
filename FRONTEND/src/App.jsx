import { BrowserRouter, Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import Shoppage from "./pages/Shoppage";
import ProductDetails from "./pages/ProductDetails";
import ShoppingCart from "./pages/ShoppingCart";
import CheckOut from "./pages/CheckOut";
import CheckOutStepTwo from "./pages/CheckOutStepTwo";
import CheckOutStepThree from "./pages/CheckOutStepThree";
import Dashboard from "./pages/admin/Dashboard";
import AdminLayout from "./layouts/admin/AdminLayout";
import Products from "./pages/admin/Products";
import Categories from "./pages/admin/Categories";
import Orders from "./pages/admin/Orders";
import Customers from "./pages/admin/Customers";
import Coupons from "./pages/admin/Coupons";
import Settings from "./pages/admin/Settings";
import ShopLayout from "./layouts/shop/ShopLayout";
import CheckOutStepFour from "./pages/CheckOutStepFour";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AuthLayout from "./layouts/auth/AuthLayout";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Shop */}
        <Route path="/" element={<ShopLayout />}>
          <Route index element={<Homepage />} />
          <Route path="shop" element={<Shoppage />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<ShoppingCart />} />

          <Route path="checkout" element={<CheckOut />} />
          <Route path="checkoutsteptwo" element={<CheckOutStepTwo />} />
          <Route path="checkoutstepthree" element={<CheckOutStepThree />} />
          <Route path="checkoutstepfour" element={<CheckOutStepFour />} />
        </Route>

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
