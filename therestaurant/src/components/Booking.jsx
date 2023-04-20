import { useState } from "react";
import React from "react";
import { createBooking } from "..//services/blockchain.js"
// import { DisplayCalendar } from "../components/DisplayCalendar";


export const Booking = () => {
  const [restaurantId, setRestaurantId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [partySize, setPartySize] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await createBooking(
        restaurantId,
        name,
        date,
        time,
        partySize
      );
      console.log("Booking created:", result);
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

// I took away the calendar for now. To check later
//  <div id="calendar"><DisplayCalendar /></div>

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
        <button type="submit">Book a table</button>
      </form>
    </div>
  );
};
