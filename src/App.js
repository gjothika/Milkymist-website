import './App.css';
import milky from "../src/assets/milky.avif"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Chocolate from "./pages/Chocolate";
import Ice from "./pages/Ice";
import Butter from "./pages/Butter";
import Paneer from "./pages/Paneer";
import Curd from "./pages/Curd";
import Ghee from "./pages/Ghee";
import Cheese from "./pages/Cheese";
import Desserts from "./pages/Desserts";
import Drinks from "./pages/Drinks";
import Brochure from "./pages/Brochure";
import Nutrition from "./pages/Nutrition";
import Porlers from "./pages/Porlers";
import Sustainability from "./pages/Sustainability";
import Boards from "./pages/Boards";
import Events from "./pages/Events";
import Financial from "./pages/Financial";
import Policies from "./pages/Policies";
import Cir from "./pages/Cir";
import Corporate from "./pages/Corporate";
import Ipo from "./pages/Ipo";
import Contact from "./pages/Contact";
import StudentList from './pages/StudentList'
function App() {
  return (
     <BrowserRouter>

      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <img src={milky} className="milky" alt='milky' style={{width:"180px", height:"40px"}} ></img>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" to="/">Home</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/Products" role="button" data-bs-toggle="dropdown" aria-expanded="false">Products</Link>
          <ul className="dropdown-menu">
             <li><Link className="dropdown-item" to="/products/chocolate">Chocolate</Link></li>
            <li><Link className="dropdown-item" to="/Products/Ice">Ice Cream</Link></li>
            <li><Link className="dropdown-item" to="/Products/Butter">Butter</Link></li>
            <li><Link className="dropdown-item" to="/Products/Paneer">Paneer</Link></li>
            <li><Link className="dropdown-item" to="/Products/Curd">Curd</Link></li>
            <li><Link className="dropdown-item" to="/Products/Ghee">Ghee</Link></li>
            <li><Link className="dropdown-item" to="/Products/Cheese">Cheese</Link></li>
            <li><Link className="dropdown-item" to="/Products/Desserts">Desserts</Link></li>
            <li><Link className="dropdown-item" to="Products/Drinks">Ready to Drinks</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Brochure">Brochure</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Nutrition">Nutrition & Blogs</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Porlers">Porlers</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="/#" role="button" data-bs-toggle="dropdown" aria-expanded="false">About Us</a>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/About/Sustainability">Sustainability</Link></li>
            <li><Link className="dropdown-item" to="/About/Boards">Boards of Directors</Link></li>
            <li><Link className="dropdown-item" to="/About/Events">Events and Activities</Link></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Investors</a>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/Investors/Financial">Financial Information</Link></li>
            <li><Link className="dropdown-item"to="/Investors/Policies">Policies</Link></li>
            <li><Link className="dropdown-item"to="/Investors/Cir">CIR</Link></li>
            <li><Link className="dropdown-item"to="/Investors/Corporate">Corporate Governance</Link></li>
            <li><Link className="dropdown-item"to="/Investors/Ipo">IPO</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Contact">Contact Us</Link>
        </li>
      </ul>
        <button className="btn" type="button">Buy Now</button>
    </div>
  </div>
</nav>


<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/Products" element={<Products />} />
  <Route path="/Products/Chocolate" element={<Chocolate />} />
  <Route path="/products/Ice" element={<Ice />} />
  <Route path="/products/Butter" element={<Butter />} />
  <Route path="/products/Panner" element={<Paneer />} />
  <Route path="/products/Curd" element={<Curd />} />
  <Route path="/products/Ghee" element={<Ghee/>} />
  <Route path="/products/Cheese" element={<Cheese />} />
  <Route path="/products/Desserts" element={<Desserts />} />
  <Route path="/products/Drinks" element={<Drinks />} />
  <Route path="/Brochure" element={<Brochure />} />
  <Route path="/Nutrition" element={<Nutrition />} />
  <Route path="/Porlers" element={<Porlers />} />
  <Route path="/About/Sustainability" element={<Sustainability />} />
  <Route path="/About/Boards" element={<Boards/>} />
  <Route path="/About/Events" element={<Events/>} />
  <Route path="/Investors/Financial" element={<Financial/>} />
  <Route path="/Investors/Policies" element={<Policies/>} />
  <Route path="/Investors/Cir" element={<Cir/>}/>
  <Route path="/Investors/Corporate" element={<Corporate/>} />
  <Route path="/Investors/Ipo" element={<Ipo/>} />
  <Route path="/contact" element={<Contact />} />
   <Route path="/StudentList" element={<StudentList />} />
</Routes>
      
</BrowserRouter>



  );
}

export default App;
