// src/services/blockchain.js: use "tjänst" (service): in this file goes ALL blockchain-related functionality.

import Web3 from "web3";
import Restaurants from "../Restaurants.json";

const getWeb3 = () =>
  new Promise((resolve, reject) => {
    window.addEventListener("load", async () => {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        try {
          await window.ethereum.request({ method: "eth_requestAccounts" });
          resolve(web3);
        } catch (error) {
          reject(error);
        }
      } else if (window.web3) {
        const web3 = window.web3;
        console.log("Injected web3 detected.");
        resolve(web3);
      } else {
        const provider = new Web3.providers.HttpProvider(
          "http://127.0.0.1:9545"
        );
        const web3 = new Web3(provider);
        console.log("No web3 instance injected, using Local web3.");
        resolve(web3);
      }
    });
  });

const getContract = async (web3) => {
  try {
    const networkId = await web3.eth.net.getId();
    const deployedNetwork = Restaurants.networks[networkId];
    return new web3.eth.Contract(
      Restaurants.abi,
      deployedNetwork && deployedNetwork.address
    );
  } catch (error) {
    console.error(error);
  }
};

export { getWeb3, getContract };
