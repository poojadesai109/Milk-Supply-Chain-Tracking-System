import { ethers } from "ethers";

// ✅ UPDATED ADDRESS
const contractAddress = "0xA06d5Daeff0b43459E15bC4F0682251908eF0668";

// ✅ ABI (UPDATED)
const contractABI = [

  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_batchId",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_farmerName",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_location",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_quantity",
        "type": "string"
      }
    ],
    "name": "addBatch",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },

  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_batchId",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_distributor",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_retailer",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_status",
        "type": "string"
      }
    ],
    "name": "updateBatch",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },

  {
    "inputs": [],
    "name": "getAllBatches",
    "outputs": [
      {
        "components": [
          {
            "internalType": "string",
            "name": "batchId",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "farmerName",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "location",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "quantity",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "distributor",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "retailer",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "status",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          }
        ],
        "internalType": "struct SupplyChain.Batch[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },

  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_batchId",
        "type": "string"
      }
    ],
    "name": "getBatch",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }

];

// ================= CONTRACT CONNECTION =================

const getEthereumObject = () => window.ethereum;

const getContract = async () => {

  const ethereum = getEthereumObject();

  if (!ethereum) {
    alert("Install MetaMask");
    return null;
  }

  await ethereum.request({
    method: "eth_requestAccounts"
  });

  const provider = new ethers.BrowserProvider(ethereum);
  const signer = await provider.getSigner();

  const contract = new ethers.Contract(
    contractAddress,
    contractABI,
    signer
  );

  return contract;
};

// ================= FARMER ADD BATCH =================

export const addBatch = async (batchId, farmerName, location, quantity) => {

  const contract = await getContract();

  const tx = await contract.addBatch(
    batchId,
    farmerName,
    location,
    quantity
  );

  await tx.wait();
};

// ================= UPDATE BATCH =================

export const updateBatch = async (batchId, distributor, retailer, status) => {

  const contract = await getContract();

  const tx = await contract.updateBatch(
    batchId,
    distributor,
    retailer,
    status
  );

  await tx.wait();
};

// ================= FETCH SINGLE BATCH =================

export const getBatch = async (batchId) => {

  const contract = await getContract();

  const data = await contract.getBatch(batchId);

  return {
    batchId: data[0],
    farmerName: data[1],
    location: data[2],
    quantity: data[3],
    distributor: data[4],
    retailer: data[5],
    status: data[6],
    timestamp: data[7].toString()
  };
};

// ================= FETCH ALL HISTORY =================

export const getAllBatches = async () => {

  const contract = await getContract();

  const data = await contract.getAllBatches();

  return data.map((b) => ({
    batchId: b.batchId,
    farmerName: b.farmerName,
    location: b.location,
    quantity: b.quantity,
    distributor: b.distributor,
    retailer: b.retailer,
    status: b.status,
    timestamp: b.timestamp.toString()
  }));
};