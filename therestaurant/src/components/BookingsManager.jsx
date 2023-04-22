import React, { useEffect, useState } from "react";
import { connectToBlockchain, getBookings } from "../services/blockchain.js";
import { deleteBooking } from "../services/blockchain.js";
import { ShowBookings } from "./ShowBookings.jsx";

export const BookingsManager = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { contract } = await connectToBlockchain();
        const restaurantId = 1; // for now, hard-coded

        const sortedBookings = await getBookings(contract, restaurantId);

        setBookings(sortedBookings);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, []);

  const filterOutBooking = (bookings, id) => {
    return bookings.filter((booking) => booking.id !== id);
  };

  const handleDeleteBooking = (id) => {
    deleteBooking(id);
    const updatedBookings = filterOutBooking(bookings, id);
    setBookings(updatedBookings);
  };

  const DeleteBtn = (id) => {
    const handleClick = () => {
      handleDeleteBooking(id);
    };
    return <button onClick={handleClick}>delete</button>;
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Party size</th>
          <th>Time</th>
          <th>Action</th>
        </tr>
      </thead>
      <ShowBookings bookings={bookings} DeleteBtn={DeleteBtn} />
    </table>
  );
};

// NEED delettebtn here bc of filter bookings, cant be seperated. (setbookings). Would rather put if-sats at row 48-54 but dont know how.
// -- Cathy: created a separate function handleDeleteBooking() to update the state and call it from handleClick(). Not sure this made it "simpler" but def more modular!
