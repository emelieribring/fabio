import React, { useState } from "react";
import { BeginBooking } from "./BeginBooking";
import { CheckoutForm } from "./CheckoutForm";
import { CheckAvailability } from "./CheckAvailability";
import { FinishBooking } from "./FinishBooking";
import { timeSlots } from "./Timeslot";
import { createBooking } from "../services/blockchain.js";
import styled from "styled-components";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";

const BookingsFont = styled.div`
  display: flex;
  width: 100vw;
  justify-content: center;
`;

export const Booking = (Admin) => {
  const isitAdmin = Admin.isAdmin;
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
  const [bookingSuccessful, setBookingSuccessful] = useState(false);
const [isNewBooking, setIsNewBooking] = useState(true);
//const [editingBookingId, setEditingBookingId]=useState(null);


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
    if (!gdprAccepted || !name || !email || !phoneNumber) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const result = await createBooking(
        restaurantId,
        name,
        email,
        phoneNumber,
        date,
        parseFloat(time),
        partySize,
        gdprAccepted
      );

      let message;
      if (partySize === "0") {
        message = `Hi, Sebastian! You've been booked in for precisely 0.000 spots at ${time.slice(
          0,
          2
        )}:${time.slice(2)}. Better squeeze in tight and cozy up! Welcome!`;
      } else {
        message = `Hi! We have received your booking for ${date} at ${time.slice(
          0,
          2
        )}:${time.slice(2)}. We have reserved ${Math.ceil(
          partySize / 6
        )} table(s) for your party of ${partySize}. Welcome!`;
        console.log("Booking created:", result);
      }
      setBookingMessage(message);
      setIsAvailable(null); // reset!
      setBookingComplete(true);
      setBookingSuccessful(result);
    } catch (error) {
      console.error(error);
    }
  };


  const handleReset = () => {
    setBookingMessage("");
    setBookingComplete(false);
    setBookingSuccessful(false);
  };

  const handleNewSearch = () => {
    handleReset();
   // setIsAvailable(null);
  };
  
  return (
    <div>
      {!isitAdmin && (
        <BookingsFont>
          <h1>Book a table</h1>
        </BookingsFont>
      )}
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
      <CheckAvailability
        isNewBooking={isNewBooking}
      //editingBookingId={editingBookingId}
        isAvailable={isAvailable}
        setIsAvailable={setIsAvailable}
        partySize={partySize}
        time={time}
        restaurantId={restaurantId}
        date={date}
        timeSlots={timeSlots}
        setAvailabilityChecked={setAvailabilityChecked}
        handleNewSearch={handleNewSearch}
        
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
            bookingMessage={bookingMessage}
            setBookingMessage={setBookingMessage}
            setBookingComplete={setBookingComplete}
            /* handleBooking={() => {
              if (!gdprAccepted || !name || !email || !phoneNumber) {
                alert("Please fill in all required fields.");
              } else {
                handleBooking();
              }
            }} */
          />
        </>
      )}

      {bookingComplete && (
        <>
          <p>{bookingMessage}</p>
        </>
      )}
    </div>
  );
};
