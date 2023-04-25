import { LogoutBtn } from "./LogoutBtn";
import { BookingsManager } from "./BookingsManager";
import { Blockchain } from "./Blockchain";
import { Booking } from "./Booking";
import styled from "styled-components";

const DivBookingM = styled.div`
    display: flex;
    flex-direction: column;
    margin-right: 200px;
`;

const AdminBookingDiv = styled.div`
    width: 100vw;
    display: flex;
    align-self: center;
    justify-content: space-between;
`;

const AdminBooking = styled.div`
  div{
    width: 300px;
    justify-content: center;
    margin: 20px;
  }

  label{
    color: #000;
    align-self: center;
  }

  input{
    width: 200px;
    align-self: center;
  }

  select{
    width: 225px;
  }
`;

export const AdminPanel = () => {
  
  const handleLogout = () => {
  
  };

  return (
    <>
      <Blockchain />
      <AdminBookingDiv>
        <AdminBooking>
          <Booking isAdmin={true}/>
        </AdminBooking>
        <DivBookingM>
      <strong>
        <p>List all bookings</p>
      </strong>
      <BookingsManager />
      </DivBookingM>
      </AdminBookingDiv>
      <LogoutBtn handleLogout={handleLogout} />
    </>
  );
};
