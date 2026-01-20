import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import Chatbot from "../components/Chatbot";
import { predictFlood, getSoilMoisture } from "../services/api"; // Import the API functions
import SoilMoisturePage from "../pages/SoilMoisturePage";
export default function Dashboard({ setSoilHistory }) {
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [risk, setRisk] = useState(null);
  const [soil, setSoil] = useState(null);
  const [loading, setLoading] = useState(false);
  const [soilHistory, setSoilHistoryState] = useState([]);  // For storing soil history
  const [showGraph, setShowGraph] = useState(false);  // To toggle between displaying value and graph

  const navigate = useNavigate();

  // 📍 When user selects location from map
  const handleLocationSelect = async (latitude, longitude) => {
    setLat(latitude);
    setLng(longitude);
    setRisk(null);
    setSoil(null);
    setSoilHistoryState([]); // Reset history for new location

    const response = await predictFlood(latitude, longitude);
    setRisk(response.flood_risk); // Set flood risk state
  };

  // 🌱 Fetch SMAP soil moisture and go to chart
  const handleSoilMoisture = async () => {
    if (!lat || !lng) return;

    setLoading(true);

    const data = await getSoilMoisture(lat, lng);
    setSoil(data);

    // Store with date → yearly / time-series graph
    const currentYear = new Date().getFullYear();
    setSoilHistoryState((prev) => [
      ...prev,
      {
        year: currentYear,
        depth: 30,  // Example depth (in cm)
        soil_moisture: data.soil_moisture,
      },
    ]);

    setLoading(false);

    // Toggle between showing the soil moisture value and graph
    setShowGraph(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🌊 Flood & Soil Moisture Dashboard</h1>

      {/* MapView Component */}
      <MapView onLocationSelect={handleLocationSelect} />

      {risk && (
        <p>
          <b>Flood Risk:</b> {risk}
        </p>
      )}

      {lat && lng && (
        <button onClick={handleSoilMoisture} disabled={loading}>
          {loading ? "Fetching Soil Moisture..." : "🌱 View Soil Moisture"}
        </button>
      )}

      {/* Show current soil moisture or chart */}
      {soil && !showGraph && (
        <div>
          <p>
            <b>Latest Soil Moisture:</b> {soil.soil_moisture} m³/m³
          </p>
          <p>
            <b>Status:</b> {soil.status}
          </p>
        </div>
      )}

      {/* Show the graph after pressing the button second time */}
      {showGraph && soilHistory.length > 0 && (
        <div style={{ width: "85%", margin: "auto" }}>
          <h2>📈 Soil Moisture Trend by Depth</h2>
          <SoilMoisturePage soilHistory={soilHistory} />
        </div>
      )}

      {/* Chatbot Component */}
      {risk && <Chatbot lat={lat} lng={lng} risk={risk} />}
    </div>
  );
}
