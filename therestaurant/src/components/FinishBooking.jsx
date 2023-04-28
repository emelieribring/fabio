import React, { useState } from "react";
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
  handleBooking,
}) => {
  const [hasBooked, setHasBooked] = useState(false);

  return (
    <StyledDivBook>
      <StyledFormBook
        onSubmit={(event) => {
          event.preventDefault();
          handleBooking();
        }}
      >
        <StyledBtnBook type="submit">Book</StyledBtnBook>
      </StyledFormBook>
    </StyledDivBook>
  );
};
