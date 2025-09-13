
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Buy from "./pages/Buy";
import Sell from "./pages/Sell";
import Footer from "./components/Footer";
import Agents from  './pages/Agents';
import Blogs from './pages/Blogs';
import Contact from './pages/Contact';
import Rent from './pages/Rent'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 pt-20">
          <Routes>

            <Route path="/" element={<Login />} />
            
          
            <Route path="/login" element={<Login />} />

            <Route path="/buy" element={<Buy />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/agents" element={<Agents/>}></Route>
            <Route path='/blogs' element={<Blogs/>} ></Route>
            <Route path="/contact" element={<Contact/>}></Route>
            <Route path="/rent" element={<Rent/>}></Route>

           
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
