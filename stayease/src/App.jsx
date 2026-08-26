import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Luxury from "./pages/Luxury";
import Budget from "./pages/Budget";
import HotelDetails from "./pages/HotelDetails";
import Bookings from "./pages/Bookings";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Hotels - Parent Route */}
        <Route
          path="/hotels"
          element={<Hotels />}
        >
          {/* Nested Routes will be added here */}
          <Route
            path="luxury"
            element={<Luxury />}
          />

          <Route
            path="budget"
            element={<Budget />}
          />
        </Route>

        {/* Hotel Details */}
        <Route
          path="/hotels/:id"
          element={<HotelDetails />}
        />

        {/* Other Pages */}
        <Route
          path="/bookings"
          element={<Bookings />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;