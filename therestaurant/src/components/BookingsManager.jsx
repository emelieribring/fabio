import React, { useEffect, useState } from "react";
import { deleteBooking, editBooking } from "../services/blockchain.js";
import { ShowBookings } from "./ShowBookings.jsx";
import { fetchBookings } from "./FetchBookings.jsx";
import { Booking } from "./Booking";


export const BookingsManager = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    (async function () {
      try {
        let getBookings = await fetchBookings();
        console.log(getBookings);
        setBookings(getBookings);
      } catch (e) {
        console.error(e);
      }
    })();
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

    const refreshBookings = async () => {
      try {
        let getBookings = await fetchBookings();
        console.log(getBookings);
        setBookings(getBookings);
      } catch (e) {
        console.error(e);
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

    return <button onClick={handleClick}>Delete</button>;
  };

  const handleEdit = async (
    id,
    numberOfGuests,
    name,
    email,
    phone,
    date,
    time
  ) => {
    try {
      const concatenatedInfo = `${name}|${email}|${phone}`;

      let result = await editBooking(
        id,
        numberOfGuests,
        concatenatedInfo,
        date,
        time
      );

      // update list after edit
      const updatedBookings = bookings.map((booking) =>
        booking.id === id
          ? { ...booking, numberOfGuests, name: concatenatedInfo, date, time }
          : booking
      );
      setBookings(updatedBookings);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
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
    </div>
  );
};
