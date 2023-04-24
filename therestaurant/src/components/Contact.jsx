import styled from "styled-components";
import './Contact.css';

const StyledContactFont = styled.h1`
    font-size: 60px;
    color: #000;
    font-family: Kiona;
    position: relative;
    align-self: center;

    @media only screen and (min-width: 768px) {
        font-size: 100px;
    }
`;

const StyledFormDiv = styled.div`
    position: relative;
    top: 2%;
    left: 28.5%;
    width: 800px;
    height: 200px;
    display: flex;
    flex-direction: column;
`;

const StyledEmailInput = styled.input.attrs({ type: "email" })`
  width: 105%;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
`;

const StyledNameInput = styled.input.attrs({ type: "email" })`
  width: 30%;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
`;

const StyledMessageInput = styled.input.attrs({ type: "email" })`
  width: 105%;
  height: 100%;
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid gray;
`;

export const Contact = () => {
    return (
        <div className="backgroundContract">
            <div className='restaurantPhoto'></div>
            <StyledContactFont>CONTACT</StyledContactFont>
            <StyledFormDiv>
                <div className="NamePhone">
                    <StyledNameInput type="text" placeholder="Name" />
                    <StyledNameInput type="text" placeholder="Phone" />
                </div>
                <div  className="Email"> 
                    <StyledEmailInput type="text" placeholder="Email"/>
                    <StyledMessageInput type="text" placeholder="Message"/>
                </div>
            </StyledFormDiv>
        </div>
    )
}