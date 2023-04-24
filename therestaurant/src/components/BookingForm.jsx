// BookingForm.jsx
import React from "react";

export const BookingForm = ({
  name,
  email,
  phoneNumber,
  gdprAccepted,
  handleInputChange,
  handleBookingFormSubmit,
}) => {
  return (
    <div>
      <h2>Enter your details</h2>
      <form>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Phone number:
          <input
            type="tel"
            name="phoneNumber"
            value={phoneNumber}
            onChange={handleInputChange}
          />
        </label>
        <label htmlFor="gdprAccepted">
          GDPR Agreement:
          <input
            type="checkbox"
            name="gdprAccepted"
            id="gdprAccepted"
            checked={gdprAccepted}
            onChange={(e) => handleInputChange(e, "gdprAccepted")}
          />
          I accept the GDPR agreement
        </label>
        <br />
        <button onClick={handleBookingFormSubmit}>Book table</button>
      </form>
    </div>
  );
};
