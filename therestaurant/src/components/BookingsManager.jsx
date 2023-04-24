import React, { useEffect, useState } from "react";
import { connectToBlockchain, getBookings } from "../services/blockchain.js";
import { deleteBooking, editBooking } from "../services/blockchain.js";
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

  const handleDeleteBooking = async (id) => {
    try {
      await deleteBooking(id);
      const updatedBookings = filterOutBooking(bookings, id);
      setBookings(updatedBookings);
    } catch (error) {
      console.error(error);
    }
  };

  const DeleteBtn = ({ id, handleDeleteBooking }) => {
    const handleClick = async () => {
      try {
        await handleDeleteBooking(id);
      } catch (error) {
        console.error(error);
      }
    };

    return <button onClick={handleClick}>delete</button>;
  };

  const handleEdit = async ( id, numberOfGuests, name, date, time) => {
    
    try {
      let result = await editBooking(id, numberOfGuests, name, date, time);
      console.log(result);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Name</th>
          <th>Party size</th>
          <th>Time</th>
          <th>Action</th>
        </tr>
      </thead>
      <ShowBookings
        bookings={bookings}
        DeleteBtn={DeleteBtn}
        handleDeleteBooking={handleDeleteBooking}
        handleEdit={handleEdit}
      />
    </table>
  );
};

// NEED delettebtn here bc of filter bookings, cant be seperated. (setbookings). Would rather put if-sats at row 48-54 but dont know how.
// -- Cathy: created a separate function handleDeleteBooking() to update the state and call it from handleClick(). Not sure this made it "simpler" but def more modular!
