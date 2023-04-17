// display info on UI that we are successfully interacting with the blockchain

import { useState, useEffect } from "react";
import { getWeb3, getContract } from "../services/blockchain";

function Blockchain() {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function connectToBlockchain() {
      try {
        const web3 = await getWeb3();
        setWeb3(web3);

        const contract = await getContract(web3);
        setContract(contract);

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    }
    connectToBlockchain();
  }, []);

  if (loading) {
    return <p>Page loading...</p>;
  }

  return (
    <div>
      <p>Smart contract address: {contract.options.address}</p>
      <p>Blockchain component works!</p>
    </div>
  );
}

export default Blockchain;
