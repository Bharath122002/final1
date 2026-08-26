import {
  createContext,
  useContext,
  useReducer
} from "react";


// Create Context

const BookingContext = createContext();


// Initial State

const initialState = {
  bookings: []
};


// Reducer

function bookingReducer(state, action) {

  switch (action.type) {

    case "ADD_BOOKING":

      return {
        ...state,
        bookings: [
          ...state.bookings,
          action.payload
        ]
      };


    case "REMOVE_BOOKING":

      return {
        ...state,
        bookings: state.bookings.filter(
          (booking) =>
            booking.id !== action.payload
        )
      };


    case "CLEAR_BOOKINGS":

      return {
        ...state,
        bookings: []
      };


    default:

      return state;
  }
}


// Provider

export function BookingProvider({
  children
}) {

  const [state, dispatch] =
    useReducer(
      bookingReducer,
      initialState
    );


  return (
    <BookingContext.Provider
      value={{
        bookings: state.bookings,
        dispatch
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}


// Custom Context Hook

export function useBooking() {

  return useContext(BookingContext);

}