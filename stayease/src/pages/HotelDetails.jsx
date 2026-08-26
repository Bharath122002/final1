import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  useEffect,
  useState,
  useRef
} from "react";

import {
  useBooking
} from "../context/BookingContext";


function HotelDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const {
    dispatch
  } = useBooking();

  const [hotel, setHotel] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [showBooking, setShowBooking] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      guests: "",
      checkIn: "",
      checkOut: ""
    });

  const [formErrors, setFormErrors] =
    useState({});

  const nameInputRef =
    useRef(null);


  useEffect(() => {

    const fetchHotel = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error(
            "Hotel not found"
          );
        }

        const data =
          await response.json();

        setHotel(data);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    fetchHotel();

  }, [id]);


  useEffect(() => {

    if (showBooking) {

      nameInputRef.current?.focus();

    }

  }, [showBooking]);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };


  const validateForm = () => {

    const errors = {};


    if (!formData.name.trim()) {

      errors.name =
        "Please enter your name.";

    }


    if (!formData.email.trim()) {

      errors.email =
        "Please enter your email.";

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(formData.email)
    ) {

      errors.email =
        "Please enter a valid email.";

    }


    if (!formData.phone.trim()) {

      errors.phone =
        "Please enter your phone number.";

    } else if (
      !/^[0-9]{10}$/
        .test(formData.phone)
    ) {

      errors.phone =
        "Phone number must contain 10 digits.";

    }


    if (!formData.guests) {

      errors.guests =
        "Please select number of guests.";

    }


    if (!formData.checkIn) {

      errors.checkIn =
        "Please select check-in date.";

    }


    if (!formData.checkOut) {

      errors.checkOut =
        "Please select check-out date.";

    }


    if (
      formData.checkIn &&
      formData.checkOut &&
      formData.checkOut <=
        formData.checkIn
    ) {

      errors.checkOut =
        "Check-out must be after check-in.";

    }


    setFormErrors(errors);

    return (
      Object.keys(errors).length === 0
    );

  };


  const handleSubmit = (event) => {

    event.preventDefault();


    if (!validateForm()) {
      return;
    }


    const newBooking = {

      id: Date.now(),

      hotelId: hotel.id,

      hotelName: hotel.title,

      hotelImage:
        hotel.thumbnail,

      price:
        Math.round(
          hotel.price * 80
        ),

      guestName:
        formData.name,

      email:
        formData.email,

      phone:
        formData.phone,

      guests:
        formData.guests,

      checkIn:
        formData.checkIn,

      checkOut:
        formData.checkOut

    };


    dispatch({
      type: "ADD_BOOKING",

      payload: newBooking
    });


    setShowBooking(false);


    navigate("/bookings");

  };


  if (loading) {

    return (
      <div className="page">

        <div className="status-message">

          <h2>
            Loading hotel...
          </h2>

        </div>

      </div>
    );

  }


  if (error) {

    return (
      <div className="page">

        <div className="error-message">

          <h2>
            {error}
          </h2>

        </div>

      </div>
    );

  }


  return (
    <div className="page">

      <div className="details-card">

        <img
          src={
            hotel.images?.[0]
            || hotel.thumbnail
          }
          alt={hotel.title}
        />


        <div className="details-content">

          <span className="details-tag">
            {hotel.category}
          </span>

          <h1>
            {hotel.title}
          </h1>

          <p className="details-rating">
            ★ {hotel.rating} Rating
          </p>

          <p className="details-description">
            {hotel.description}
          </p>


          <div className="details-info">

            <div>

              <span>
                Price
              </span>

              <strong>
                ₹
                {Math.round(
                  hotel.price * 80
                )}
              </strong>

            </div>


            <div>

              <span>
                Discount
              </span>

              <strong>
                {hotel.discountPercentage}%
              </strong>

            </div>

          </div>


          <button
            className="book-button"
            onClick={() =>
              setShowBooking(true)
            }
          >
            Book This Hotel
          </button>


          {showBooking && (

            <form
              className="booking-form"
              onSubmit={handleSubmit}
            >

              <h2>
                Complete Your Booking
              </h2>


              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />

                {formErrors.name && (

                  <span className="form-error">
                    {formErrors.name}
                  </span>

                )}

              </div>


              <div className="form-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />

                {formErrors.email && (

                  <span className="form-error">
                    {formErrors.email}
                  </span>

                )}

              </div>


              <div className="form-group">

                <label>
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="10 digit number"
                  value={formData.phone}
                  onChange={handleChange}
                />

                {formErrors.phone && (

                  <span className="form-error">
                    {formErrors.phone}
                  </span>

                )}

              </div>


              <div className="form-group">

                <label>
                  Number of Guests
                </label>

                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >

                  <option value="">
                    Select guests
                  </option>

                  <option value="1">
                    1 Guest
                  </option>

                  <option value="2">
                    2 Guests
                  </option>

                  <option value="3">
                    3 Guests
                  </option>

                  <option value="4">
                    4 Guests
                  </option>

                </select>

                {formErrors.guests && (

                  <span className="form-error">
                    {formErrors.guests}
                  </span>

                )}

              </div>


              <div className="date-row">

                <div className="form-group">

                  <label>
                    Check-in
                  </label>

                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                  />

                  {formErrors.checkIn && (

                    <span className="form-error">
                      {formErrors.checkIn}
                    </span>

                  )}

                </div>


                <div className="form-group">

                  <label>
                    Check-out
                  </label>

                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleChange}
                  />

                  {formErrors.checkOut && (

                    <span className="form-error">
                      {formErrors.checkOut}
                    </span>

                  )}

                </div>

              </div>


              <button
                type="submit"
                className="confirm-button"
              >
                Confirm Booking
              </button>


              <button
                type="button"
                className="cancel-button"
                onClick={() =>
                  setShowBooking(false)
                }
              >
                Cancel
              </button>

            </form>

          )}

        </div>

      </div>

    </div>
  );
}

export default HotelDetails;