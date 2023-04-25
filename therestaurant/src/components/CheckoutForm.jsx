// CheckoutForm.jsx
import React from "react";

export const CheckoutForm = ({
  name,
  setName,
  email,
  setEmail,
  phoneNumber,
  setPhoneNumber,
  gdprAccepted,
  setGdprAccepted,
}) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    switch (name) {
      case "name":
        setName(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "phoneNumber":
        setPhoneNumber(value);
        break;
      default:
        break;
    }
  };

  const handleGdprChange = (e) => {
    setGdprAccepted(e.target.checked);
  };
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

