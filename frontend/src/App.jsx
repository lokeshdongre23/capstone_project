import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import HomePage from "./pages/HomePage";
import DestinationListPage from "./pages/DestinationListPage";
import PackageDetailsPage from "./pages/PackageDetailsPage";
import BookingForm from "./pages/BookingForm";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinations" element={<DestinationListPage />} />
        <Route path="/package/:id" element={<PackageDetailsPage />} />
        <Route path="/booking" element={<BookingForm />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
