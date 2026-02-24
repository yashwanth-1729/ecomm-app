import {HashRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import './style.css';
import Product from "./components/Products";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Signup from "./components/Signup";   // <-- import Signup
import Admin from "./components/Admin";

function App() {
  return (
    <div className="app">
      <HashRouter>
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="products" element={<Product />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />  
          <Route path="cart" element={<Cart />} />
          <Route path="admin" element={<Admin />} />
        </Routes>
      </HashRouter>
      
    </div>
  );
}

export default App;