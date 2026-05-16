import "./App.css";

import { useState, useEffect } from "react";

import {
  addBatch,
  updateBatch,
  getBatch,
  getAllBatches   // ✅ ADDED
} from "./contract";

function App() {

  const [role, setRole] = useState("");

  const [batchId, setBatchId] = useState("");
  const [farmerName, setFarmerName] = useState("");
  const [location, setLocation] = useState("");
  const [quantity, setQuantity] = useState("");

  const [distributor, setDistributor] = useState("");
  const [retailer, setRetailer] = useState("");

  const [status, setStatus] = useState("");

  const [result, setResult] = useState(null);

  const [message, setMessage] = useState("");

  const [history, setHistory] = useState([]);

  // ================= LOAD HISTORY FROM BLOCKCHAIN =================

  const loadHistory = async () => {
    try {

      const data = await getAllBatches();  // ✅ BLOCKCHAIN SOURCE

      setHistory(data);

      localStorage.setItem(
        "batchHistory",
        JSON.stringify(data)
      );

    } catch (err) {

      console.log("Blockchain fetch failed, using localStorage fallback");

      const saved = localStorage.getItem("batchHistory");

      if (saved) {
        setHistory(JSON.parse(saved));
      }
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // ================= ADD BATCH =================

  const handleAddBatch = async () => {

    try {

      if (!batchId || !farmerName || !location || !quantity) {
        setMessage("❌ Please Fill All Fields");
        return;
      }

      setMessage("⏳ Processing Blockchain Transaction...");

      await addBatch(batchId, farmerName, location, quantity);

      await loadHistory(); // 🔥 refresh from blockchain

      setMessage("✅ Batch Added Successfully");

    } catch (err) {
      console.log(err);
      setMessage("❌ Batch Creation Failed");
    }
  };

  // ================= UPDATE BATCH =================

  const handleUpdateBatch = async () => {

    try {

      if (!batchId) {
        setMessage("❌ Enter Batch ID");
        return;
      }

      setMessage("⏳ Updating Blockchain Data...");

      await updateBatch(batchId, distributor, retailer, status);

      await loadHistory(); // 🔥 refresh from blockchain

      setMessage("✅ Batch Updated Successfully");

    } catch (err) {
      console.log(err);
      setMessage("❌ Update Failed");
    }
  };

  // ================= FETCH =================

  const handleFetchBatch = async () => {

    try {

      const data = await getBatch(batchId);

      setResult(data);

      setMessage("✅ Batch Retrieved");

    } catch (err) {

      console.log(err);

      setMessage("❌ Fetch Failed");
    }
  };

  // ================= STATUS COLORS =================

  const getStatusClass = (status) => {

    if (status === "Packed") return "packed";
    if (status === "Shipped") return "shipped";
    if (status === "Delivered") return "delivered";

    return "";
  };

  return (

    <div className="main-container">

      <div className="hero-section">
        <h1>🥛 Milk Supply Chain Tracking System</h1>
        <p>Blockchain Based Product Traceability Platform</p>
      </div>

      <div className="role-section">

        <div className={`role-card ${role === "Farmer" ? "active-role" : ""}`}
          onClick={() => setRole("Farmer")}>
          👨‍🌾 Farmer
        </div>

        <div className={`role-card ${role === "Distributor" ? "active-role" : ""}`}
          onClick={() => setRole("Distributor")}>
          🚚 Distributor
        </div>

        <div className={`role-card ${role === "Retailer" ? "active-role" : ""}`}
          onClick={() => setRole("Retailer")}>
          🏪 Retailer
        </div>

      </div>

      <div className="dashboard">

        <h2>Supply Chain Dashboard</h2>

        <h3 className="current-role">
          Current Role: {role || "Not Selected"}
        </h3>

        <input
          type="text"
          placeholder="Enter Batch ID"
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
        />

        {role === "Farmer" && (
          <>
            <input
              type="text"
              placeholder="Farmer Name"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Farm Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <input
              type="text"
              placeholder="Milk Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />

            <button onClick={handleAddBatch}>
              Add Batch
            </button>
          </>
        )}

        {role === "Distributor" && (
          <>
            <input
              type="text"
              placeholder="Distributor Name"
              value={distributor}
              onChange={(e) => setDistributor(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="Shipped">Shipped</option>
            </select>

            <button onClick={handleUpdateBatch}>
              Update Batch
            </button>
          </>
        )}

        {role === "Retailer" && (
          <>
            <input
              type="text"
              placeholder="Retailer Name"
              value={retailer}
              onChange={(e) => setRetailer(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="Delivered">Delivered</option>
            </select>

            <button onClick={handleUpdateBatch}>
              Update Batch
            </button>
          </>
        )}

        <div className="fetch-section">
          <button onClick={handleFetchBatch}>
            Fetch Batch
          </button>
        </div>

        {message && (
          <div className="message-box">
            {message}
          </div>
        )}

        {result && (
          <div className="result-card">

            <h2>Batch Details</h2>

            <p><strong>Batch ID:</strong> {result.batchId}</p>
            <p><strong>Farmer:</strong> {result.farmerName}</p>
            <p><strong>Location:</strong> {result.location}</p>
            <p><strong>Quantity:</strong> {result.quantity}</p>
            <p><strong>Distributor:</strong> {result.distributor}</p>
            <p><strong>Retailer:</strong> {result.retailer}</p>

            <p>
              <strong>Status:</strong>
              <span className={`status-badge ${getStatusClass(result.status)}`}>
                {result.status}
              </span>
            </p>

            <p>
              <strong>Timestamp:</strong>{" "}
              {new Date(Number(result.timestamp) * 1000).toLocaleString()}
            </p>

          </div>
        )}

        {/* ================= HISTORY TABLE ================= */}

        <div className="history-section">

          <h2>Stored Batch History (Blockchain)</h2>

          <table>

            <thead>
              <tr>
                <th>Batch ID</th>
                <th>Farmer</th>
                <th>Status</th>
                <th>Distributor</th>
                <th>Retailer</th>
              </tr>
            </thead>

            <tbody>

              {history.map((item, index) => (
                <tr key={index}>
                  <td>{item.batchId}</td>
                  <td>{item.farmerName}</td>
                  <td>{item.status}</td>
                  <td>{item.distributor}</td>
                  <td>{item.retailer}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      <footer>
        Powered by Ethereum Sepolia Blockchain
      </footer>

    </div>
  );
}

export default App;