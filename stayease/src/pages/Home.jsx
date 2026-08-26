import { useState } from "react";
import { useNavigate } from "react-router-dom";

import HotelCard from "../components/HotelCard";

function Home() {

  const navigate = useNavigate();

  const [destination, setDestination] = useState("");

  const [checkIn, setCheckIn] = useState("");

  const [checkOut, setCheckOut] = useState("");


  const popularHotels = [
    {
      name: "The Grand Palace",
      location: "Hyderabad",
      price: "4,500",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    },
    {
      name: "Ocean View Resort",
      location: "Goa",
      price: "5,200",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    },
    {
      name: "Mountain Retreat",
      location: "Manali",
      price: "3,800",
      rating: "4.6",
      image:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
    }
  ];


  const handleSearch = (event) => {

    event.preventDefault();

    if (!destination.trim()) {
      alert("Please enter a destination");
      return;
    }

    navigate(
      `/hotels?search=${encodeURIComponent(destination)}`
    );

  };


  return (
    <div>

      {/* Hero */}

      <section className="home-hero">

        <div className="hero-content">

          <p className="hero-label">
            FIND YOUR PERFECT STAY
          </p>

          <h1>
            Stay somewhere
            <span> unforgettable.</span>
          </h1>

          <p className="hero-description">
            Discover comfortable hotels and beautiful
            destinations for your next journey.
          </p>

        </div>


        {/* Search */}

        <form
          className="search-box"
          onSubmit={handleSearch}
        >

          <div className="search-item">

            <label>
              Destination
            </label>

            <input
              type="text"
              placeholder="Where are you going?"
              value={destination}
              onChange={(event) =>
                setDestination(event.target.value)
              }
            />

          </div>


          <div className="search-item">

            <label>
              Check-in
            </label>

            <input
              type="date"
              value={checkIn}
              onChange={(event) =>
                setCheckIn(event.target.value)
              }
            />

          </div>


          <div className="search-item">

            <label>
              Check-out
            </label>

            <input
              type="date"
              value={checkOut}
              onChange={(event) =>
                setCheckOut(event.target.value)
              }
            />

          </div>


          <button
            type="submit"
            className="search-button"
          >
            Search
          </button>

        </form>

      </section>


      {/* Popular Hotels */}

      <section className="popular-section">

        <div className="section-heading">

          <div>

            <p className="section-label">
              OUR RECOMMENDATIONS
            </p>

            <h2>
              Popular stays
            </h2>

          </div>

          <p>
            Handpicked places for your next trip.
          </p>

        </div>


        <div className="hotel-grid">

          {popularHotels.map((hotel) => (

            <HotelCard
              key={hotel.name}
              name={hotel.name}
              location={hotel.location}
              price={hotel.price}
              rating={hotel.rating}
              image={hotel.image}
            />

          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;