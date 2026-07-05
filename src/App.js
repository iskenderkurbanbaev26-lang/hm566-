import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage/HomePage";
import CartPage from "./pages/CartPage/CartPage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { useEffect } from "react";
import { useCategoryStore } from "./store/store";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './style.scss';

function App() {
  const getCategories = useCategoryStore(s => s.getCategories);

  useEffect(()=>{
      getCategories()
  }, []);
  return (
    <BrowserRouter>

      <Header />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnHover />

      <Routes >
        <Route element={<HomePage />} path="/" />
        <Route element={<CartPage />} path="/cart" />
        <Route element={<CategoryPage />} path="/category/:category" />
        <Route element={<ProductPage />} path="/product/:id" />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
