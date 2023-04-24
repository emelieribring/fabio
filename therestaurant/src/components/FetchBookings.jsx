import { connectToBlockchain, getBookings } from "../services/blockchain.js";

export const fetchBookings = async () => {
    try {
      const { contract } = await connectToBlockchain();
      const restaurantId = 1; // for now, hard-coded

      const sortedBookings = await getBookings(contract, restaurantId);

      return sortedBookings;
    } catch (error) {
      console.error(error);
    }
  };