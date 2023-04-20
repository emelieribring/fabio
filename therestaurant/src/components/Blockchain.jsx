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
    </div>
  );

};

export default Blockchain;
