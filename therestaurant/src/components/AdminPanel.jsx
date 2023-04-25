import { LogoutBtn } from "./LogoutBtn";
import { BookingsManager } from "./BookingsManager";
import { Blockchain } from "./Blockchain";
import { Booking } from "./Booking";

export const AdminPanel = () => {
  
  const handleLogout = () => {
  
  };

  return (
    <>
      <Blockchain />
      <Booking isAdmin={true}/>
      <strong>
        <p>List all bookings</p>
      </strong>
      <BookingsManager />
      <LogoutBtn handleLogout={handleLogout} />
    </>
  );
};
