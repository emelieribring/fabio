import React from "react";
import styled from "styled-components";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";
import { Booking} from "./Booking";


const StyledDivAvailability = styled.div`
    display: flex;
    position: relative;
    flex-direction: column;
    width: 100vw;
    align-self: center;
`;


const StyledCheckBtn = styled.button`
 width: 200px;
 height: 50px;
 padding: 10px;
 position: relative;
 align-self: center;
 font-size: 16px;
 border-radius: 5px;
 border: 1px solid gray;
 margin: 20px;
 font-family: Kiona;
 color: #000;
`;


const StyledP = styled.p`
   font-family: Kiona;
   color: #fff;
   align-self: center;
   font-size: 30px;
   position: relative;
   left: -10px;
`;


export const CheckAvailability = ({
  isAvailable,
  setIsAvailable,
  partySize,
  time,
  restaurantId,
  date,
  timeSlots,
  setAvailabilityChecked,
  handleNewSearch
}) => {
  const handleCheckAvailability = async () => {
    if (!restaurantId || !partySize || !timeSlots || !date) {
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
        setAvailabilityChecked(true);
        if (typeof handleNewSearch === "function") {
          handleNewSearch();
        }

        if (!available) {
          const formattedTime = `${selectedTimeSlot.start.slice(
            0,
            2
          )}:${selectedTimeSlot.start.slice(2)}`;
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

  return (
    <StyledDivAvailability>
      <StyledCheckBtn
        type="button"
        onClick={handleCheckAvailability}
        disabled={!restaurantId || !partySize || !date || !timeSlots}
      >
        Check availability
      </StyledCheckBtn>
      {isAvailable === null ? null : isAvailable ? (
        partySize === "0" ? (
          <StyledP>Hej Sebastian! Du är så välkommen!</StyledP>
        ) : (
          <StyledP>Table available!</StyledP>
        )
      ) : (
        <StyledP>
          {partySize === "0"
            ? "Hej Sebastian! Du är så välkommen!"
            : `No tables available for ${partySize} ${
                partySize > 1 ? "people" : "person"
              } at ${time.slice(0, 2)}:${time.slice(
                2
              )}. Please select another date.`}
        </StyledP>
      )}
    </StyledDivAvailability>
  ); 
};
