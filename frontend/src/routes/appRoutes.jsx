
import {Routes, Route} from "react-router-dom";
import Home from "../pages/storefront/Home/home";
import Login from "../pages/admin/Login/login";
import Products from "../pages/storefront/Products/products";
import Contact from "../pages/storefront/Contact/contact";
import About from "../pages/storefront/About/about";

function AppRoutes (){
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} /> 
        </Routes>
    );
}
export default AppRoutes;