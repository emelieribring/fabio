export const ShowBookings = ({bookings, DeleteBtn}) => {
    console.log(bookings)
    const filteredBookings = bookings.filter(booking => booking.id !== "0");
   
    return ( 
        filteredBookings.map((booking) => {
        return (
            <tbody>
            <tr key={booking.id}>
            <td>{new Date(booking.date).toLocaleDateString()}</td>
            <td>{booking.numberOfGuests}</td>
            <td>{booking.time}:00</td>
            <td><DeleteBtn id={booking.id}/></td>
            </tr>
            </tbody>
      )}
    ))     
      
}
