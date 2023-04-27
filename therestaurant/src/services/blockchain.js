import Web3 from "web3";
import Restaurants from "../Restaurants.json";

// CONNECT TO WEB3 BY CHECKING AVAILABLE ETHEREUM PROVIDERS
export const getWeb3 = async () => {
  if (window.ethereum) {
    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    return web3;
  } else if (window.web3) {
    return new Web3(window.web3.currentProvider);
  } else {
    const provider = new Web3.providers.HttpProvider("http://127.0.0.1:7545");
    return new Web3(provider);
  }
};

// ESTABLISH CONNECTION TO CHAIN AND RETRIEVE SMART CONTRACT
export const connectToBlockchain = async () => {
  try {
    const web3Instance = await getWeb3();

    const contractInstance = await getContract(web3Instance);

    return {
      web3: web3Instance,
      contract: contractInstance,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
};

// FETCH CONTRACT ADDRESS DYNAMICALLY
export const getContract = async (web3) => {
  const networkId = await web3.eth.net.getId();
  const deployedNetwork = Restaurants.networks[networkId];

  if (!deployedNetwork) {
    console.error(
      "No deployed network found for the contract. Please check your configuration."
    );
    return null;
  }

  return new web3.eth.Contract(
    Restaurants.abi,
    deployedNetwork && deployedNetwork.address
  );
};

// CREATE RESTAURANT
export const createRestaurant = async (web3, name) => {
  if (!name) {
    console.error("Invalid restaurant name.");
    return null;
  }

  const accounts = await web3.eth.getAccounts();
  const contract = await getContract(web3);

  try {
    const gas = await contract.methods
      .createRestaurant(name)
      .estimateGas({ from: accounts[0] });
    const gasPrice = await web3.eth.getGasPrice();

    await contract.methods
      .createRestaurant(name)
      .send({ from: accounts[0], gas, gasPrice });

    const restaurantId = await contract.methods.restaurantCount().call();
    const restaurant = await contract.methods.restaurants(restaurantId).call();

    console.log(
      `Restaurant created with ID: ${restaurant.id} and name: ${restaurant.name}`
    );

    return {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      contract,
    };
  } catch (error) {
    console.error("createRestaurant transaction error:", error);
  }
};

// CREATE BOOKING
export const createBooking = async (
  restaurantId,
  name,
  email,
  phoneNumber,
  date,
  time,
  partySize,
  gdprAccepted
) => {
  const web3 = await getWeb3();
  const accounts = await web3.eth.getAccounts();
  const contract = await getContract(web3);
  const concatenatedInfo = `${name}|${email}|${phoneNumber}`;
  
console.log(`Concatenated Info: ${concatenatedInfo}`);



  try {
    const result = await contract.methods
      .createBooking(
        partySize,
        concatenatedInfo,
        date, 
        time, 
        restaurantId
      )
      .send({ from: accounts[0] });

     
    const tablesUsed = calculateTablesUsed(partySize);

    console.log(
      `Booking created with transaction hash: ${result.transactionHash}. Time: ${time}. Party size: ${partySize}. Tables used: ${tablesUsed}`
    );
    return result.transactionHash;
  } catch (error) {
    console.error(error);
  }
};


// CHECK TABLE AVAILABILITY BEFORE ENABLING BOOKING
const calculateTablesUsed = (partySize) => {
  if (partySize <= 0) return 0;
  return Math.ceil(partySize / 6);
};

// CHECK AVAILABILITY
export const checkAvailability = async (
  contract,
  restaurantId,
  date,
  time,
  partySize,
  editingBookingId = null,
  isNewBooking = false
) => {
  try {
    const allBookingIds = await contract.methods
      .getBookings(restaurantId)
      .call();

    console.log("All Booking Ids:", allBookingIds);
    console.log("Order being edited:", editingBookingId);
    const bookings = await Promise.all(
      allBookingIds.map(async (bookingId) => {
        return await contract.methods.bookings(bookingId).call();
      })
    );

    console.log("All Bookings:", bookings); // Log all bookings

    // Filter out the booking being edited or not, depending on isNewBooking value
    const filteredBookings = isNewBooking
      ? bookings.filter(
          (booking) =>
            booking.date === date && Number(booking.time) === Number(time)
        )
      : bookings.filter(
          (booking) =>
            String(booking.id) !== String(editingBookingId) &&
            booking.date === date &&
            Number(booking.time) === Number(time)
        );

    console.log("Filtered Bookings:", filteredBookings);
    let totalTablesUsed = 0;

    filteredBookings.forEach((booking) => {
      totalTablesUsed += Math.ceil(booking.numberOfGuests / 6);
    });

    console.log("Total Tables Used:", totalTablesUsed); // Log total tables used
    console.log("Tables Locked Up:", totalTablesUsed); // Log parallel bookings by everyone but "editingBookingId"

    const totalTables = 15;
    const availableTables = totalTables - totalTablesUsed;
    const availableSeats = availableTables * 6;

    console.log("Available Tables:", availableTables); // Log available tables
    console.log("Max Table Allowance:", availableTables);
    console.log("Max Party Size:", availableSeats); // Log available tables: if 7 tables are available, it means I can go up to 42, regardless of current partySize

    const tablesRequired = Math.ceil(partySize / 6);

    return availableTables >= tablesRequired;
  } catch (error) {
    console.error(error);
  }
};




// EXTRACT ALL BOOKINGS FOR ADMIN
export const getBookings = async (contract, restaurantId) => {
  try {
    

    const bookingIds = await contract.methods.getBookings(restaurantId).call();
    const existingBookings = await Promise.all(
      bookingIds.map((id) => contract.methods.bookings(id).call())
    );

    const sortedBookings = existingBookings.sort((a, b) => {
      return new Date(a.date) - new Date(b.date);
    });

    return sortedBookings;
  } catch (error) {
    console.error("getBookings error:", error);
    return [];
  }
};

// DELETE BOOKING
export const deleteBooking = async (id) => {
  const web3 = await getWeb3();
  const accounts = await web3.eth.getAccounts();
  const contract = await getContract(web3);
  try {
    const result = await contract.methods
      .removeBooking(id)
      .send({ from: accounts[0] });
    console.log(
      `Booking deleted with transaction hash: ${result.transactionHash}. id: ${id}`
    );
    return result;
  } catch (error) {
    console.error(error);
  }
};

//EDIT BOOKING
export const editBooking = async (id, numberOfGuests, name, date, time) =>{
  
   const web3 = await getWeb3();
   const accounts = await web3.eth.getAccounts();
   const contract = await getContract(web3);
    try {
    const result = await contract.methods.editBooking(
             id,
             numberOfGuests,
             name,
             date, 
             time, 
            )
        .send({ from: accounts[0] });
        console.log( result )
        return result;
      } catch (error) {
        console.error(error);
      }
}
     
