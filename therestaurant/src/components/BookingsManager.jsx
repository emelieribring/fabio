import React, { useEffect, useState } from "react";
import { deleteBooking, editBooking } from "../services/blockchain.js";
import { ShowBookings } from "./ShowBookings.jsx";
import { fetchBookings } from "./FetchBookings.jsx";
// import { getWeb3 } from "../services/blockchain.js"; // in order to fix MetaMask error when user denies MetaMask transaction to be executed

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


 // Had to remove this fix as it generated trouble with the regular deleting functiuonality. Check again if we have all the time of the universe left?   

/* // fixing MetaMask error when not completing deletion operation
 const handleDeleteBooking = async (id) => {
   try {
     const web3Instance = await getWeb3();
     const transactionHash = await deleteBooking(id); // Get the transaction hash
     const receipt = await web3Instance.eth.getTransactionReceipt(
       transactionHash
     ); // get the transaction receipt first!
     if (receipt && receipt.status) {
       // wait for successful transaction before updating bookings!
       const updatedBookings = filterOutBooking(bookings, id);
       setBookings(updatedBookings);
     }
   } catch (error) {
     console.error(error);
   }
 };
 */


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

  const handleEdit = async (id, numberOfGuests, name, date, time) => {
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
