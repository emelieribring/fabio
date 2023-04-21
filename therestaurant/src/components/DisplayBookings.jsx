import React, { useEffect, useState } from "react";
import { connectToBlockchain, getBookings } from "../services/blockchain.js";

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
          </tr>
        ))}
      </tbody>
    </table>
  );
};
