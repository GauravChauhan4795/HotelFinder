import { Routes, Route } from"react-router-dom";
import Home from"./pages/Home.jsx";
import HotelDetails from"./pages/HotelDetails.jsx";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotel/:id" element={<HotelDetails />} />
        </Routes>
    );
}