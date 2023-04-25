// add GDPR check && name, email, phone filled out check before enabling button

import React from "react";
import { createBooking } from "../services/blockchain";
import styled from "styled-components";

const StyledBtnBook = styled.button`
  width: 300px;
  height: 100%;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
  margin: 5px;
  position: relative;
  left: 35%;
  top: 100%;
  font-family: Kiona;
  color: #000;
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
  setBookingMessage,
  setBookingComplete,
}) => {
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
          parseFloat(time),
          0
        );
        setBookingMessage(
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
          parseFloat(time),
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
      setBookingComplete(true);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <StyledBtnBook type="submit">Book</StyledBtnBook>
    </form>
  );
};
