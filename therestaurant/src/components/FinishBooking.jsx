// add GDPR check && name, email, phone filled out check before enabling button

import React from "react";
import { createBooking } from "../services/blockchain";
import styled from "styled-components";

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
          `Hi! We have received your booking for ${date} at ${time.slice(
            0,
            2
          )}:${time.slice(2)}. We have reserved ${Math.ceil(
            partySize / 6
          )} table(s) for your party of ${partySize}. Welcome!`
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
    <StyledDivBook>
      <StyledFormBook onSubmit={handleSubmit}>
        <StyledBtnBook type="submit">Book</StyledBtnBook>
      </StyledFormBook>
    </StyledDivBook>
  ); 
};
