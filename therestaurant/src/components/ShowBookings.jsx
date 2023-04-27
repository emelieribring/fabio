import { EditBooking } from "./EditBooking";

export const parseConcatenatedInfo = (concatenatedInfo) => {
  const [name, email, phone] = concatenatedInfo.split("|");
  return { name, email, phone };
};

export const ShowBookings = ({
  bookings,
  DeleteBtn,
  handleDeleteBooking,
  handleEdit,
}) => {
  return (
    <tbody>
      {bookings.map((booking) => {
        const { name, email, phone } = parseConcatenatedInfo(booking.name);

        return (
          <tr key={booking.id}>
            <td>{booking.id}</td>
            <td>{new Date(booking.date).toLocaleDateString()}</td>
            <td>{name}</td>
            <td>{email}</td> 
            <td>{phone}</td>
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
                name={name}
                email={email}
                phone={phone}
                handleDeleteBooking={handleDeleteBooking}
              />
              <EditBooking
                bookingId={booking.id}
                booking={booking}
                handleEdit={handleEdit}
              />
            </td>
          </tr>
        );
      })}
    </tbody>
  );
};



