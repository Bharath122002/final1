import {
  NavLink,
  Outlet,
  useSearchParams
} from "react-router-dom";

import HotelCard from "../components/HotelCard";

import useHotels from "../hooks/useHotels";

function Hotels() {

  const {
    hotels,
    loading,
    error
  } = useHotels();


  const [searchParams] = useSearchParams();

  const searchText =
    searchParams.get("search") || "";


  const filteredHotels = hotels.filter((hotel) => {

    if (!searchText) {
      return true;
    }

    return (
      hotel.title
        .toLowerCase()
        .includes(searchText.toLowerCase())
      ||
      hotel.category
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );

  });


  return (
    <div className="page">

      <div className="page-heading">

        <h1>
          Explore Hotels
        </h1>

        <p>
          Find a comfortable stay for your
          next journey.
        </p>

      </div>


      {/* Search Result */}

      {searchText && (
        <div className="search-result">

          Search results for:
          <strong>
            {" "}
            "{searchText}"
          </strong>

        </div>
      )}


      {/* Nested Navigation */}

      <div className="category-links">

        <NavLink to="/hotels">
          All Hotels
        </NavLink>

        <NavLink to="luxury">
          Luxury
        </NavLink>

        <NavLink to="budget">
          Budget
        </NavLink>

      </div>


      {/* API Results */}

      <div className="hotel-grid">

        {loading && (
          <div className="status-message">

            <h2>
              Loading hotels...
            </h2>

            <p>
              Please wait while we find
              the best stays for you.
            </p>

          </div>
        )}


        {error && (
          <div className="error-message">

            <h2>
              Something went wrong
            </h2>

            <p>
              {error}
            </p>

          </div>
        )}


        {!loading &&
          !error &&
          filteredHotels.length === 0 && (

            <div className="status-message">

              <h2>
                No hotels found
              </h2>

              <p>
                Try searching for another
                destination or category.
              </p>

            </div>

          )
        }


        {!loading &&
          !error &&
          filteredHotels.map((hotel) => (

            <HotelCard
              key={hotel.id}
              id={hotel.id}
              name={hotel.title}
              location={hotel.category}
              price={Math.round(hotel.price * 80)}
              image={hotel.thumbnail}
              rating={hotel.rating.toFixed(1)}
            />

          ))
        }

      </div>


      <Outlet />

    </div>
  );
}

export default Hotels;