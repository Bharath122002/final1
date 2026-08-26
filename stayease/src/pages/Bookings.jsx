import {
  useBooking
} from "../context/BookingContext";

function Bookings() {

  const {
    bookings,
    dispatch
  } = useBooking();


  const removeBooking = (id) => {

    dispatch({
      type: "REMOVE_BOOKING",
      payload: id
    });

  };


  const clearBookings = () => {

    dispatch({
      type: "CLEAR_BOOKINGS"
    });

  };


  return (
    <div className="page">

      <div className="bookings-header">

        <div>

          <p className="section-label">
            YOUR TRIPS
          </p>

          <h1>
            My Bookings
          </h1>

        </div>


        {bookings.length > 0 && (

          <button
            className="clear-button"
            onClick={clearBookings}
          >
            Clear All
          </button>

        )}

      </div>


      {bookings.length === 0 ? (

        <div className="empty-bookings">

          <div className="empty-icon">
            🏨
          </div>

          <h2>
            No bookings yet
          </h2>

          <p>
            Your confirmed hotel bookings
            will appear here.
          </p>

        </div>

      ) : (

        <div className="booking-list">

          {bookings.map((booking) => (

            <div
              className="booking-card"
              key={booking.id}
            >

              <img
                src={booking.hotelImage}
                alt={booking.hotelName}
              />


              <div className="booking-info">

                <h2>
                  {booking.hotelName}
                </h2>

                <p>
                  👤 {booking.guestName}
                </p>

                <p>
                  👥 {booking.guests} Guest(s)
                </p>

                <p>
                  📅 {booking.checkIn}
                  {" → "}
                  {booking.checkOut}
                </p>

                <strong>
                  ₹{booking.price}
                  {" / night"}
                </strong>

              </div>


              <button
                className="remove-button"
                onClick={() =>
                  removeBooking(booking.id)
                }
              >
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Bookings;