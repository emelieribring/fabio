import {
    getWeb3,
    getContract,
    createRestaurant,
    getLastRestaurant,
    connectToBlockchain,
  } from "../services/blockchain";
  import Blockchain from "./Blockchain";

export const Booking = (createBooking) => {

    const handleSubmit = () => {
        createBooking();
    };

    const handleChange = () => {

    };

    return <div>Booking works!
        <form onSubmit={handleSubmit}>
        <input onChange={handleChange} type="text" />
        <input onChange={handleChange} type="text" name="" id="" />
        <button>Book a table</button>
        </form>
    </div>
}