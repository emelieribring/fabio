import React from "react";
import {
  checkAvailability,
  connectToBlockchain,
} from "../services/blockchain.js";
import { Booking} from "./Booking";

export const CheckAvailability = ({
  isAvailable,
  setIsAvailable,
  partySize,
  time,
  restaurantId,
  date,
  timeSlots,
  setAvailabilityChecked,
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
    <>
      <button
        type="button"
        onClick={handleCheckAvailability}
        disabled={!restaurantId || !partySize || !date || !timeSlots}
      >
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
    </>
  );
};
