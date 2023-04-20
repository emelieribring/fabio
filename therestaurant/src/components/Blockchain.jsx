import React, { useState, useEffect } from "react";
import { Booking } from "./Booking";
import {
  getWeb3,
  getContract,
  createRestaurant,
  getLastRestaurant,
  connectToBlockchain,
} from "../services/blockchain";



const Blockchain = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [restaurantId, setRestaurantId] = useState(null);
  const [restaurantName, setRestaurantName] = useState("");

// CREATE RESTAURANT
  const handleCreateRestaurant = async () => {
    try {
      const result = await createRestaurant(web3, name);
      if (result) {
        const { restaurantId, restaurantName } = result;
        console.log(
          `Restaurant created with ID: ${restaurantId} and name: ${restaurantName}`
        );
        setRestaurantId(restaurantId);
        setRestaurantName(restaurantName);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const createBooking = async (restaurantId, name, date, time, partySize) => {

    const accounts = await web3.eth.getAccounts();

    try {
        const result = await contract.methods.createBooking(
          restaurantId,
          name,
          date, // date (in Unix timestamp format)
          time, // time (in hours, from 0 to 23)
          partySize // party size
        ).send({ from: accounts[0] })
        .once("receipt", async (receipt) => {
          console.log(receipt);
        })
        console.log(`Booking created with transaction hash: ${result.transactionHash}`, createBooking);
      } catch (error) {
        console.error(error);
      }
  };


// CONNECT TO BLOCKCHAIN
 useEffect(() => {
   async function init() {
     const result = await connectToBlockchain();
     if (result) {
       setWeb3(result.web3);
       setContract(result.contract);
     }
     setLoading(false);
   }
   init();
 }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <p>Smart contract address: {contract.options.address}</p>
      <p>Blockchain component works!</p>
      <input
        type="text"
        placeholder="Enter restaurant name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleCreateRestaurant}>Create Restaurant</button>
      {restaurantId && restaurantName && (
        <p>
          Last restaurant created: {restaurantName} (ID: {restaurantId})
        </p>
      )}
      <h1>Restaurant booking system</h1>
      <Booking createBooking={createBooking} />
    </div>
  );

};

export default Blockchain;
