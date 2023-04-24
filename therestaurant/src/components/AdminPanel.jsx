import { LogoutBtn } from "./LogoutBtn";
import { BookingsManager } from "./BookingsManager";
import { Blockchain } from "./Blockchain";

export const AdminPanel = () => {
  const handleLogout = () => {
  
  };

  return (
    <>
      <Blockchain />
      <strong>
        <p>List all bookings</p>
      </strong>
      <BookingsManager />
      <LogoutBtn handleLogout={handleLogout} />
    </>
  );
};
