import React from "react";
import styled from "styled-components";
import './Booking.css';


const BeginBackground = styled.div`
   display: flex;
   justify-content: center;
`;

const BeginStyled = styled.div`
   align-self: center;
`;


const StyledInput = styled.input`
 width: 300px;
 height: 100%;
 padding: 10px;
 font-size: 16px;
 border-radius: 5px;
 border: 1px solid gray;
 margin: 5px;
`;


const StyledSelect = styled.select`
 width: 323px;
 height: 100%;
 padding: 10px;
 font-size: 16px;
 border-radius: 5px;
 border: 1px solid gray;
 margin: 5px;
`;


const StyledLabel = styled.label`
   font-family: Kiona;
   color: #fff;
`;

export const BeginBooking = ({
  restaurantId,
  date,
  time,
  partySize,
  timeSlots,
  handleInputChange,
}) => {
  const currentDate = new Date().toISOString().split("T")[0];

  return (
    <BeginBackground>
      <BeginStyled>
        <div>
          <StyledLabel htmlFor="restaurantId">Restaurant ID</StyledLabel><br></br>
          <StyledInput
            type="text"
            name="restaurantId"
            value={restaurantId}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <StyledLabel htmlFor="date">Date</StyledLabel><br></br>
          <StyledInput
            type="date"
            name="date"
            value={date}
            onChange={handleInputChange}
            min={currentDate}
          />
        </div>
        <div>
          <StyledLabel htmlFor="time">Time</StyledLabel><br></br>
          <StyledSelect name="time" value={time} onChange={handleInputChange}>
            <option value="">Select time slot</option>
            {timeSlots.map((slot) => (
              <option key={slot.id} value={String(slot.start)}>
                {slot.label}
              </option>
            ))}
          </StyledSelect>
        </div>
        <div>
          <StyledLabel htmlFor="partySize">Party size</StyledLabel><br></br>
          <StyledInput
            type="number"
            min="0"
            step="1"
            name="partySize"
            value={partySize}
            onChange={handleInputChange}
          />
        </div>
      </BeginStyled>
    </BeginBackground>
  );
};
