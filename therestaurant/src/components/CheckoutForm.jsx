// CheckoutForm.jsx
import React from "react";
import styled from "styled-components";

const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    width: 440px;
    align-self: center;
    position: relative;
    top: 50px;
    left: 5%;
`;

const StyledInput = styled.input`
  width: 200px;
  height: 20px;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
  margin: 5px;
`;

const StyledInputGDPR = styled.input`
  width: 200px;
  height: 20px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
  margin: 10px;
`;

const StyledLabel = styled.label`
    font-family: Kiona;
    color: #fff;
`;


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
    <StyledDiv>
      <div>
        <StyledLabel htmlFor="name">Name</StyledLabel><br></br>
        <StyledInput
          type="text"
          name="name"
          value={name}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <StyledLabel htmlFor="email">Email</StyledLabel><br></br>
        <StyledInput
          type="email"
          name="email"
          value={email}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <StyledLabel htmlFor="phoneNumber">Phone number</StyledLabel><br></br>
        <StyledInput
          type="text"
          name="phoneNumber"
          value={phoneNumber}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <StyledLabel htmlFor="gdprAccepted">I accept the GDPR policy</StyledLabel><br></br>
        <StyledInputGDPR
          type="checkbox"
          name="gdprAccepted"
          checked={gdprAccepted}
          onChange={handleGdprChange}
        />
      </div>
    </StyledDiv>
  );
};

