
import React, { useEffect, useState } from "react";
import { deleteBooking, editBooking } from "../services/blockchain.js";
import { ShowBookings } from "./ShowBookings.jsx";
import { fetchBookings } from "./FetchBookings.jsx";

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

  const handleEdit = async (id, numberOfGuests, name, date, time) => {
    try {
      let result = await editBooking(id, numberOfGuests, name, date, time);
      console.log(result);
      fetchBookings();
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
      <tbody>
        <ShowBookings
          bookings={bookings}
          DeleteBtn={DeleteBtn}
          handleDeleteBooking={handleDeleteBooking}
          handleEdit={handleEdit}
        />
      </tbody>
    </table>
  );
};


/* import React, { useEffect, useState } from "react";
import { deleteBooking, editBooking } from "../services/blockchain.js";
import { ShowBookings } from "./ShowBookings.jsx";
import { fetchBookings } from "./FetchBookings.jsx";

export const BookingsManager = () => {
  const [bookings, setBookings] = useState([]);
  
  useEffect(() => {
    (async function() {
      try {
        let getBookings = await fetchBookings();
        console.log(getBookings);
        setBookings(getBookings);
        
      } catch (e) {
          console.error(e);
      }
    })();
    ShowBookings(bookings);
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
      fetchBookings();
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
 */

