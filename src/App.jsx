import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Products from "./components/pages/products/Products";
import About from "./components/pages/about/About";
import Mahsulot from "./components/pages/products/Mahsulot";
import Header from "./components/header/Header";


function App() {
  return (
    <div>
     
 <Header />
      <main>
        <Routes>
  <Route path="/" element={<Products />} />   
  <Route path="/products" element={<Products />} />
  <Route path="/product/:id" element={<Mahsulot />} />
  <Route path="/about" element={<About />} />
</Routes>

      </main>
    </div>
  );
}

export default App;
