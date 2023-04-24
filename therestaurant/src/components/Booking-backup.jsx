// whole booking functionality with availability checks before refactoring
// keep for now

import React, { useState } from "react";
import { createBooking } from "../services/blockchain.js";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";

const timeSlots = [
  { id: 1, label: "18:00 - 21:00", start: "1800", end: "2100" },
  { id: 2, label: "21:00 - 00:00", start: "2100", end: "2400" },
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
  const [bookingSuccessMessage, setBookingSuccessMessage] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");

  const isFormValid = () => {
    return (
      restaurantId &&
      date &&
      time &&
      partySize &&
      name &&
      email &&
      phoneNumber &&
      gdprAccepted
    );
  };

  const handleCheckAvailability = async () => {
    if (!isFormValid()) {
      console.error("Please fill in all required fields.");
      return;
    }
    console.log("Checking availability...");
    try {
      const { contract } = await connectToBlockchain();
      const selectedTimeSlot = timeSlots.find(
        (slot) => String(slot.start) === time
      );

      if (!selectedTimeSlot) {
        console.log("Please select a valid time slot.");
        return;
      }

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
          const formattedTime = `${time.slice(0, 2)}:${time.slice(2)}`;
          const message = `No tables available for ${partySize} ${
            partySize > 1 ? "people" : "person"
          } at ${formattedTime}. Please select another date.`;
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
        setBookingSuccessMessage(
          `Hi, Sebastian! You've been booked in for precisely 0.000 spots at ${time.slice(
            0,
            2
          )}:${time.slice(2)}. Better squeeze in tight and cozy up! Welcome!`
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
        setBookingMessage(
          `Hi! We have received your booking for ${date} and ${time.slice(
            0,
            2
          )}:${time.slice(2)}. Welcome!`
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
    // Reset booking message
    setBookingMessage("");

    if (name === "restaurantId") {
      setRestaurantId(value);
    } else if (name === "name") {
      setName(value);
    } else if (name === "date") {
      setDate(value);
    } else if (name === "time") {
      setTime(value);
    } else if (name === "partySize") {
      // Prevent negative party sizes
      if (parseInt(value) >= 0) {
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
            } at ${time.slice(0, 2)}:${time.slice(
              2
            )}. Please select another date.`;
            console.log(message);
          }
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
            type="number"
            min="0"
            step="1"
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
                } at ${time.slice(0, 2)}:${time.slice(
                  2
                )}. Please select another date.`}
          </p>
        )}

        <button
          type="submit"
          disabled={
            !isFormValid() ||
            !gdprAccepted ||
            isAvailable === null ||
            !isAvailable ||
            (partySize !== "0" && bookedTables[time] >= partySize)
          }
        >
          Book a table
        </button>
      </form>
      {bookingMessage && <p>{bookingMessage}</p>}
    </div>
  );
};
