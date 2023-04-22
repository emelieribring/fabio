export const ShowBookings = ({ bookings, DeleteBtn }) => {
  const filteredBookings = bookings.filter((booking) => booking.id !== "0");

  return (
    <tbody>
      {filteredBookings.map((booking) => (
        <tr key={booking.id}>
          <td>{booking.id}</td>
          <td>{new Date(booking.date).toLocaleDateString()}</td>
          <td>{booking.numberOfGuests}</td>
          <td>
            {booking.time
              .toString()
              .padStart(4, "0")
              .replace(/(\d{2})(\d{2})/, "$1:$2")}
            :00
          </td>
          <td>
            <DeleteBtn id={booking.id} />
          </td>
        </tr>
      ))}
    </tbody>
  );
};
