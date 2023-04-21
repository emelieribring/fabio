import React, { useState } from "react";
import { createBooking } from "../services/blockchain.js";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";

export const Booking = () => {
  const [restaurantId, setRestaurantId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [partySize, setPartySize] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isAvailable, setIsAvailable] = useState(null);
  const [bookedTables, setBookedTables] = useState({});
  const [gdprAccepted, setGdprAccepted] = useState(false);

  const handleCheckAvailability = async () => {
    console.log("Checking availability...");
    try {
      const { contract } = await connectToBlockchain();
      const available = await checkAvailability(
        contract,
        restaurantId,
        date,
        time,
        partySize
      );
      setIsAvailable(available);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (event) => {
  event.preventDefault();
  try {
    const result = await createBooking(
      restaurantId,
      name,
      email,
      phoneNumber,
      date,
      time,
      partySize
    );
    console.log("Booking created:", result);
    return result;
    
    // Update bookedTables state -- buggy!
    const newBookedTables = {
      ...bookedTables,
      [time]: (bookedTables[time] || 0) + parseInt(partySize)
    };
    setBookedTables(newBookedTables);
  } catch (error) {
    console.error(error);
  }
};

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === "restaurantId") {
      setRestaurantId(value);
    } else if (name === "name") {
      setName(value);
    } else if (name === "date") {
      setDate(value);
    } else if (name === "time") {
      setTime(value);
    } else if (name === "partySize") {
      setPartySize(value);
    }
  };

  return (
    <div>
      <h1>Book a table</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="restaurantId">Restaurant ID</label>
          <input
            type="text"
            name="restaurantId"
            value={restaurantId}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="phoneNumber">Phone number</label>
          <input
            type="text"
            name="phoneNumber"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="date">Date</label>
          <input
            type="text"
            name="date"
            value={date}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="time">Time</label>
          <input
            type="text"
            name="time"
            value={time}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="partySize">Party size</label>
          <input
            type="text"
            name="partySize"
            value={partySize}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <input
            type="checkbox"
            name="gdprAccepted"
            checked={gdprAccepted}
            onChange={(event) => setGdprAccepted(event.target.checked)}
          />
          <label htmlFor="gdprAccepted">I accept the GDPR policy</label>
        </div>
        <button type="button" onClick={handleCheckAvailability}>
          Check availability
        </button>
        {isAvailable === null ? null : isAvailable ? (
          <p>Table available!</p>
        ) : (
          <p>Sorry, no tables available for that date/time and party size.</p>
        )}
        <button
          type="submit"
          disabled={isAvailable === null || !isAvailable || !gdprAccepted}
        >
          Book a table
        </button>
      </form>
    </div>
  );
};
