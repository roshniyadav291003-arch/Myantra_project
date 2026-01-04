import { BrowserRouter, Routes, Route } from "react-router-dom";
import Men from "./assets/Components/Men.jsx";
import Women from "./assets/Components/Women.jsx";
import Kids from "./assets/Components/Kids.jsx";
import Home from "./assets/Components/Home.jsx";
import Beauty from "./assets/Components/Beauty.jsx";
import Studio from "./assets/Components/Studio.jsx";
// import Slider from "./assets/Slider.jsx";
import { useState } from "react";
import ProfilePage from "./assets/Components/Profile.jsx";
import Login_page from "./assets/Components/LoginPage.jsx"
import CartPage from "./assets/Redux/Cart_Page.jsx";


import Navbar from './assets/Navbar/Nav.jsx'
// import Slider from "./assets/Slider.jsx";
 function App() {
  const [cart, setCart] = useState()
  
  return (
    <BrowserRouter>
      <Navbar cart={cart} />
      
     

      <Routes>
         <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
        <Route path="/Men" element={<Men/>} />
        <Route path="/Women" element={<Women/>} />
        <Route path="/Kids" element={<Kids/>} />
        <Route path="/Beauty" element={<Beauty/>} />
        <Route path="/Studio" element={<Studio/>} />
          <Route path="/cart" element={<CartPage />} />
        
  <Route path="/profile" element={<ProfilePage />} />
  <Route path="/login" element={<Login_page />} />

      </Routes>
    </BrowserRouter>
  );
}
export default App