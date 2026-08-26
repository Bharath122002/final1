import { Link } from "react-router-dom";

function HotelCard({
  id,
  name,
  location,
  price,
  image,
  rating
}) {
  return (
    <div className="hotel-card">

      <img
        src={image}
        alt={name}
      />

      <div className="hotel-card-content">

        <div className="hotel-card-top">

          <h3>
            {name}
          </h3>

          <span className="rating">
            ★ {rating}
          </span>

        </div>

        <p className="location">
          📍 {location}
        </p>

        <div className="hotel-price">

          <strong>
            ₹{price}
          </strong>

          <span>
            / night
          </span>

        </div>

        <Link
          to={`/hotels/${id}`}
          className="view-button"
        >
          View Hotel
        </Link>

      </div>

    </div>
  );
}

export default HotelCard;