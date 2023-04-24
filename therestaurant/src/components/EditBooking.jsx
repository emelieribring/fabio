import React, { useState } from 'react';
import "./EditBooking.css"
import { CheckAvailability } from "./CheckAvailability";

export const EditBooking = ({ handleEdit, booking }) => {
 
 
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(booking.date);
  const [time, setTime] = useState(booking.time);
  const [numberOfGuests, setNumberOfGuests] = useState(booking.numberOfGuests);
  const [name, setName] = useState(booking.name);

  const [isAvailable, setIsAvailable] = useState(null);

  

  const timeSlots = [
      { id: 1, label: "18:00 - 21:00", start: "1800", end: "2100" },
      { id: 2, label: "21:00 - 00:00", start: "2100", end: "2400" },
  ];
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let result = await handleEdit(booking.id, numberOfGuests, name, date, time);
      console.log(result);
      return result;
    } catch (error) {
      console.error(error);
    }
  }

const handleChange = async (event) => {

  const { name, value } = event.target;

  if (name === "name") {
    setName(value);
    console.log(value);
  } else if (name === "date") {
    setDate(value);
    console.log(value);
  } else if (name === "time") {
    setTime(value);
    console.log(value);
  } else if (name === "numberOfGuests") {
    if (parseInt(value) >= 0) {
      setNumberOfGuests(value);
      console.log(value);
    }
  }
}

  const showEditForm = (event) => {
    event.preventDefault();
    setShowForm(!showForm);
  }

  return (
    <div>
      <form>
        <button onClick={showEditForm}>Edit</button>
      </form>

      {showForm && (
        <form>
          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              className="editInput"
            />
          </div>
          <div>
            <label htmlFor="date">Date</label>
            <input
              type="text"
              name="date"
              value={date}
              onChange={handleChange}
              className="editInput"
            />
          </div>
          <div>
            <label htmlFor="time">Time</label>
            <select name="time" value={time} onChange={handleChange}>
              <option value="">Select time slot</option>
              {timeSlots.map((slot) => (
                <option key={slot.id} value={String(slot.start)}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="numberOfGuests">Party size</label>
            <input
              type="number"
              min="0"
              step="1"
              name="numberOfGuests"
              value={numberOfGuests}
              onChange={handleChange}
              className="editInput"
            />
          </div>
          <CheckAvailability
            isAvailable={isAvailable}
            setIsAvailable={setIsAvailable}
            partySize={numberOfGuests}
            time={time}
            restaurantId={booking.restaurantId}
            date={date}
            timeSlots={timeSlots}
          />

          <button onClick={handleSubmit} disabled={isAvailable === null || !isAvailable}>
  Save
</button>
        </form>
      )}
    </div>
  );
  
}
