import React, { useState } from "react";
import { createBooking } from "../services/blockchain.js";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";

const timeSlots = [
  { id: 1, label: "18:00 - 21:00", start: 1800, end: 2100 },
  { id: 2, label: "21:00 - 24:00", start: 2100, end: 2400 },
];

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
      const selectedTimeSlot = timeSlots.find(
        (slot) => String(slot.start) === time
      );
      if (partySize === "0") {
        console.log(
          "Hi, Sebastian! You're so welcome. No worries. We book you in!"
        );
        setIsAvailable(true);
      } else {
        const available = await checkAvailability(
          contract,
          restaurantId,
          date,
          selectedTimeSlot.start,
          partySize
        );
        setIsAvailable(available);
        if (!available) {
          const message = `No tables available for ${partySize} ${
            partySize > 1 ? "people" : "person"
          } at ${time}. Please select another date.`;
          console.log(message);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      let result = null;
      if (partySize === "0") {
        result = await createBooking(
          restaurantId,
          "Sebastian",
          email,
          phoneNumber,
          date,
          time,
          0
        );
        console.log(
          `Hi, Sebastian! You have been booked in with exactly 0.000 places for ${time}.`
        );
      } else {
        result = await createBooking(
          restaurantId,
          name,
          email,
          phoneNumber,
          date,
          time,
          partySize
        );
        console.log("Booking created:", result);
      }
      setIsAvailable(null); // reset!
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  const handleInputChange = async (event) => {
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

      if (value === "0") {
        if (!gdprAccepted) {
          alert("Please accept GDPR before booking.");
          return;
        } else {
          console.log(
            "Hi, Sebastian! You're so welcome. No worries. We book you in!"
          );
          setIsAvailable(true);
        }
      } else {
        // check availability for new party size
        const contract = (await connectToBlockchain()).contract;
        const available = await checkAvailability(
          contract,
          restaurantId,
          date,
          parseInt(time),
          value
        );
        setIsAvailable(available);
        if (!available) {
          const message = `No tables available for ${value} ${
            value > 1 ? "people" : "person"
          } at ${time}. Please select another date.`;
          console.log(message);
        }
      }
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
          <select name="time" value={time} onChange={handleInputChange}>
            <option value="">Select time slot</option>
            {timeSlots.map((slot) => (
              <option key={slot.id} value={String(slot.start)}>
                {slot.label}
              </option>
            ))}
          </select>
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
          partySize === "0" ? (
            <p>Hej Sebastian! Du är så välkommen!</p>
          ) : (
            <p>Table available!</p>
          )
        ) : (
          <p>
            {partySize === "0"
              ? "Hej Sebastian! Du är så välkommen!"
              : `No tables available for ${partySize} ${
                  partySize > 1 ? "people" : "person"
                } at ${time}. Please select another date.`}
          </p>
        )}

        <button
          type="submit"
          disabled={
            !gdprAccepted ||
            isAvailable === null ||
            !isAvailable ||
            (partySize !== "0" && bookedTables[time] >= partySize)
          }
        >
          Book a table
        </button>
      </form>
    </div>
  );
};
