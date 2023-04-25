import { Booking } from "./Booking";
import styled from "styled-components";
import './Booking.css';

const BookingFormDiv = styled.div`
      position: relative;
      align-self: center;
  `;

export const BookingCustomer = () => {

    return(
    <div className="bookingDiv">
        <BookingFormDiv>
            <Booking isAdmin={false}/>
        </BookingFormDiv>
    </div>
    )
};
