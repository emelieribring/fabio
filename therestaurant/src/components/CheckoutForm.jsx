// CheckoutForm.jsx
import React from "react";

export const CheckoutForm = ({
  name,
  email,
  phoneNumber,
  gdprAccepted,
  handleInputChange,
  handleGdprChange,
}) => {
  return (
    <>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="phoneNumber">Phone number</label>
        <input
          type="text"
          name="phoneNumber"
          value={phoneNumber}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <input
          type="checkbox"
          name="gdprAccepted"
          checked={gdprAccepted}
          onChange={handleGdprChange}
        />
        <label htmlFor="gdprAccepted">I accept the GDPR policy</label>
      </div>
    </>
  );
};

