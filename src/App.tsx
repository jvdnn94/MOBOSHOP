import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import { Home } from "./pages/home/Home";
import { Store } from "./pages/store/Store";
import Layout from "./components/layout/Layout";
import ProductPage from "./pages/productPage/ProductPage";
import { ShopCart } from "./pages/shopcart/ShopCart";
import { ShopCartProvider } from "./context/shopContext";
import { TechNews } from "./pages/tech/TechNews";

import ScrollToTop from "./components/scrolComp.tsx"; 

function App() {
  return (
    <ShopCartProvider>
      <Router>
        <ScrollToTop />       
        
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/productpage/:id" element={<ProductPage />} />
            <Route path="/shopcart" element={<ShopCart />} />
            <Route path="/technews" element={<TechNews />} />
          </Routes>
        </Layout>
      </Router>
    </ShopCartProvider>
  );
}

export default App;