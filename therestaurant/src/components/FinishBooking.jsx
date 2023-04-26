// add GDPR check && name, email, phone filled out check before enabling button

import React, { useState } from "react";
import { createBooking } from "../services/blockchain";
import styled from "styled-components";
import { Booking } from "./Booking";

const StyledDivBook = styled.div`
  display: flex;
  width: 100vw;
  justify-content: center;
`;

const StyledFormBook = styled.form`
  display: flex;
  align-self: center;
  width: 200px;
  margin-top: 20px;
`;

const StyledBtnBook = styled.button`
  width: 200px;
  height: 50px;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
  position: relative;
  align-self: center;
  top: 100%;
  font-family: Kiona;
  color: #000;
  left: -10px;
`;

export const FinishBooking = ({
  restaurantId,
  name,
  email,
  phoneNumber,
  date,
  time,
  partySize,
  setIsAvailable,
  bookingMessage,
  setBookingMessage,
  setBookingComplete,
}) => {
  const [hasBooked, setHasBooked] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name || !email || !phoneNumber) {
      //alert("Please fill in all required fields.");
      //return;
    }

    try {
      const result = await createBooking(
        restaurantId,
        name,
        email,
        phoneNumber,
        date,
        parseFloat(time),
        partySize
      );
      if (result) {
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
        setHasBooked(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <StyledDivBook>
      <StyledFormBook onSubmit={handleSubmit}>
        <StyledBtnBook type="submit">Book</StyledBtnBook>
      </StyledFormBook>
    </StyledDivBook>
  );
};
