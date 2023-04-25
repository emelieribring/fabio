import { Booking } from "./Booking";
import styled from "styled-components";
import './Booking.css';

const BookingFormDiv = styled.div`
    display: flex;
    position: relative;
    flex-direction: column;
    width: 400px;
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
