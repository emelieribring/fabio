import React from "react";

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
    <>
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
        <label htmlFor="date">Date</label>
        <input
          type="date"
          name="date"
          value={date}
          onChange={handleInputChange}
          min={currentDate}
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
    </>
  );
};
