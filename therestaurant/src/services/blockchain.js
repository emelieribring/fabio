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
  partySize
) => {
  const web3 = await getWeb3();
  const accounts = await web3.eth.getAccounts();
  const contract = await getContract(web3);

 

  try {
    const result = await contract.methods
      .createBooking(
        partySize,
        name,
        date, // date (in Unix timestamp format)
        time, // time (in hours, from 0 to 23)
        restaurantId
      )
      .send({ from: accounts[0] });

 

    console.log(
      `Booking created with transaction hash: ${result.transactionHash}. Time: ${time}. Party size: ${partySize}`
    );
    return result.transactionHash;
  } catch (error) {
    console.error(error);
  }
};

 


// CHECK TABLE AVAILABILITY BEFORE ENABLING BOOKING
const calculateTablesUsed = (partySize) => {
  return Math.ceil(partySize / 6);
};

 

export const checkAvailability = async (
  contract,
  restaurantId,
  date,
  time,
  partySize
) => {
  try {
    const restaurant = await contract.methods.restaurants(restaurantId).call();
    const bookingIds = restaurant.bookingIds;
    const existingBookings = bookingIds
      ? await Promise.all(
          bookingIds.map((id) => contract.methods.bookings(id).call())
        )
      : [];

 

    const dateObj = new Date(date);
    const hour = parseInt(time, 10);

 

    const sameTimeSlotBookings = existingBookings.filter((booking) => {
      const bookingDate = new Date(booking.date);
      return (
        booking.restaurantId === restaurantId &&
        bookingDate.toDateString() === dateObj.toDateString() &&
        booking.time === hour
      );
    });

 

    const totalTables = 15;
    const tablesNeeded = calculateTablesUsed(partySize);
    const tablesBooked = sameTimeSlotBookings.reduce(
      (acc, booking) =>
        acc + calculateTablesUsed(parseInt(booking.numberOfGuests)),
      0
    );
    const availableTables = totalTables - tablesBooked;

 

    if (tablesNeeded <= availableTables) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.error("checkAvailability error:", error);
    return false;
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
//DELETEBOOKING
export const deleteBooking = async (id) =>{
    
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
}
//EDIT BOOKING
export const editBooking = async (id, numberOfGuests, name, date, time) =>{
const web3 = await getWeb3();
   const accounts = await web3.eth.getAccounts();
   const contract = await getContract(web3);
    try {
    const result = await contract.methods
                .editBooking(
                    id,
                    numberOfGuests,
                    name,
                    date, // date (in Unix timestamp format)
                    time, // time (in hours, from 0 to 23)
            )
          .send({ from: accounts[0] });
        console.log( result)
        return result;
      } catch (error) {
        console.error(error);
      }
}
      
     
