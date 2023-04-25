import React, { useState } from "react";
import { BeginBooking } from "./BeginBooking";
import { CheckoutForm } from "./CheckoutForm";
import { CheckAvailability } from "./CheckAvailability";
import { FinishBooking } from "./FinishBooking";
import './Booking.css';
import styled from "styled-components";

// import { createBooking } from "../services/blockchain.js";
// import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";

const BookingFormDiv = styled.div`
      position: relative;
      align-self: center;
  `;

export const timeSlots = [
  { id: 1, label: "18:00 - 21:00", start: 1800, end: 2100 },
  { id: 2, label: "21:00 - 24:00", start: 2100, end: 2400 },
];

export const Booking = () => {
  const [restaurantId, setRestaurantId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [partySize, setPartySize] = useState("");
  const [isAvailable, setIsAvailable] = useState(null);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [bookingMessage, setBookingMessage] = useState(null);
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [AvailabilityChecked, setAvailabilityChecked] = useState(false);

  const timeSlots = [
    { id: 1, label: "18:00 - 21:00", start: "1800", end: "2100" },
    { id: 2, label: "21:00 - 00:00", start: "2100", end: "2400" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    switch (name) {
      case "restaurantId":
        setRestaurantId(value);
        setBookingComplete(false); // reset bookingComplete
        break;
      case "date": // prevent bookings in the past
        if (new Date(value) >= new Date().setHours(0, 0, 0, 0)) {
          setDate(value);
          setBookingComplete(false);
        }
        break;
      case "time":
        setTime(value);
        setBookingComplete(false);
        break;
      case "partySize":
        setPartySize(value);
        setIsAvailable(null); // reset isAvailable when partySize changes!!
        setBookingComplete(false);
        break;
      default:
        break;
    }
  };

  const handleBooking = async () => {
    const result = FinishBooking({
      restaurantId,
      name: "",
      email: "",
      phoneNumber: "",
      date,
      time: parseFloat(time),
      partySize,
      setIsAvailable,
      setBookingMessage,
    });
    setBookingComplete(true);
  };

  return (
    <div className="bookingDiv">
      <h1>Book a table</h1>
      <BookingFormDiv>
      <BeginBooking
        restaurantId={restaurantId}
        setRestaurantId={setRestaurantId}
        date={date}
        setDate={setDate}
        time={time}
        setTime={setTime}
        timeSlots={timeSlots}
        handleInputChange={handleInputChange}
      />
      </BookingFormDiv>
      <CheckAvailability
        isAvailable={isAvailable}
        setIsAvailable={setIsAvailable}
        partySize={partySize}
        time={time}
        restaurantId={restaurantId}
        date={date}
        timeSlots={timeSlots}
        setAvailabilityChecked={setAvailabilityChecked}
      />
      {isAvailable && !bookingComplete && (
        <>
          <CheckoutForm
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            gdprAccepted={gdprAccepted}
            setGdprAccepted={setGdprAccepted}
          />

          <FinishBooking
            restaurantId={restaurantId}
            name={name}
            email={email}
            phoneNumber={phoneNumber}
            date={date}
            time={time}
            partySize={partySize}
            setIsAvailable={setIsAvailable}
            handleBooking={handleBooking}
            setBookingMessage={setBookingMessage}
            setBookingComplete={setBookingComplete}
          />
        </>
      )}

      {bookingComplete && <p>{bookingMessage}</p>}
    </div>
  );
};
