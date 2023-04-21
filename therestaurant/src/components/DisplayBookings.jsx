import React, { useEffect, useState } from "react";
import { connectToBlockchain, getBookings } from "../services/blockchain.js";
import { deleteBooking } from "../services/blockchain"


export const DisplayBookings = () => {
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

 // NEED delettebtn here bc of filter bookings, cant be seperated. (setbookings). Would rather put if-sats at row 48-54 but dont know how.
 const DeleteBtn = (id) => {
  console.log(id.id)
    const handleClick = ()=>{
        deleteBooking(id.id);
        let updatedBookings = bookings.filter(bookings => bookings.id !== "0");
        setBookings(updatedBookings);
    }
    return <button onClick={handleClick}>delete</button>
}

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Party size</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
      {bookings.map((booking) => ( 
      <tr key={booking.id}>
      <td>{new Date(booking.date).toLocaleDateString()}</td>
      <td>{booking.numberOfGuests}</td>
      <td>{booking.time}:00</td>
      <td><DeleteBtn id={booking.id}/></td>
      </tr>
      ))
    }
      </tbody>
    </table>
  );
}
