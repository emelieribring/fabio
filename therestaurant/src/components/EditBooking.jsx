import React, { useState, useCallback, useEffect } from "react";
import "./EditBooking.css";
import { CheckAvailability } from "./CheckAvailability";
import { timeSlots } from "./Timeslot";
// import {timeSlots} from "./Booking"; // instead of hard-coding at two different locations

// custom hook for debounce
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const EditBooking = ({ handleEdit, booking, handleNewSearch }) => {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(booking.date);
  const [time, setTime] = useState(booking.time);
  const [numberOfGuests, setNumberOfGuests] = useState(booking.numberOfGuests);
  const [name, setName] = useState(booking.name);
  const [uncommittedName, setUncommittedName] = useState(name);

  const [isAvailable, setIsAvailable] = useState(null);
  const [isOtherFieldsChanged, setIsOtherFieldsChanged] = useState(false);

  const [availabilityChecked, setAvailabilityChecked] = useState(false);

  // debounce input for "name" so it doesn't log c ca cat cath cathy in the console
  const debouncedName = useDebounce(uncommittedName, 50);
  const currentDate = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setName(debouncedName);
  }, [debouncedName]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let result = await handleEdit(
        booking.id,
        numberOfGuests,
        name,
        date,
        time
      );
      console.log(result);
      setShowForm(false); // Close the form
      setIsAvailable(null);
      setIsOtherFieldsChanged(false);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setDate(booking.date);
    setTime(booking.time);
    setNumberOfGuests(booking.numberOfGuests);
    setName(booking.name);
    setUncommittedName(booking.name);
    setIsAvailable(null);
    setIsOtherFieldsChanged(false);
  };

  const handleChange = async (event) => {
    const { name, value } = event.target;

    if (name === "name") {
      setUncommittedName(value);
      console.log(value);
    } else {
      setIsOtherFieldsChanged(true);

      if (name === "date") {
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
      // check availability only when there's a change in time slot, date, or party size, but not name!
      CheckAvailability({
        isAvailable,
        setIsAvailable,
        partySize: numberOfGuests,
        time,
        restaurantId: booking.restaurantId,
        date,
        timeSlots,
        handleNewSearch
      });
      setAvailabilityChecked(false);
    }
  };

  const showEditForm = (event) => {
    event.preventDefault();
    setShowForm(!showForm);
  };

  const isSaveEnabled = () => {
    if (!isOtherFieldsChanged && name.trim()) {
      return true;
    }

    return isAvailable && name.trim() && availabilityChecked;
  };

 return (
   <div>
     <form>
       <button onClick={showEditForm}>Edit</button>
     </form>

     {showForm && (
       <form
         style={{
           border: "1px solid darkgrey",
           borderRadius: "5px",
           padding: "16px",
         }}
       >
         <div>
           <label htmlFor="name">Name</label>
           <input
             type="text"
             name="name"
             value={name}
             onChange={(event) => setUncommittedName(event.target.value)}
             className="editInput"
           />
         </div>
         <div>
           <label htmlFor="date">Date</label>
           <input
           // type="text"
             type="date" // so that we can have the default calendar here as well
             name="date"
             value={date}
             onChange={handleChange}
             className="editInput"
             min={currentDate}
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
           setAvailabilityChecked={setAvailabilityChecked}
         />

         <button onClick={handleSubmit} disabled={!isSaveEnabled()}>
           Save
         </button>
         <button onClick={handleCancel}>Cancel</button>
       </form>
     )}
   </div>
 );
}