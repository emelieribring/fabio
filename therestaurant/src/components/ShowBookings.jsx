import { EditBooking } from "./EditBooking";

export const ShowBookings = ({ bookings, DeleteBtn, handleDeleteBooking, handleEdit }) => {


  return (
    <tbody>
      {bookings.map((booking) => (
        <tr key={booking.id}>
          <td>{booking.id}</td>
          <td>{new Date(booking.date).toLocaleDateString()}</td>
          <td>{booking.name}</td>
          <td>{booking.numberOfGuests}</td>
          <td>
            {booking.time
              .toString()
              .padStart(4, "0")
              .replace(/(\d{2})(\d{2})/, "$1:$2")}
          </td>
          <td>
            <DeleteBtn
              id={booking.id}
              name={booking.name}
              email={booking.email}
              phone={booking.phone}
              handleDeleteBooking={handleDeleteBooking}
            />
            <EditBooking
              bookingId={booking.id}
              booking={booking}
              handleEdit={handleEdit}
            />
          </td>
        </tr>
      ))}
    </tbody>
  );
};
