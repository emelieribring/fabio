import { LogoutBtn } from "./LogoutBtn";
import { DisplayBookings } from "./DisplayBookings";
// import React, { useEffect, useState } from "react";

export const AdminPanel = () => {
  // const [displayBookings, setDisplayBookings] = useState(false);
  // const handleDisplayBookings = () => {
  //   setDisplayBookings(!displayBookings);
  //};
  

  return (
    <>
      <p>--------------------------------------</p>
      <form>add booking</form>

      <li>
        {/* <button onClick={handleDisplayBookings}>Show all bookings</button> */}
      </li>
      <LogoutBtn />

      <DisplayBookings/>
    </>
  );
};
