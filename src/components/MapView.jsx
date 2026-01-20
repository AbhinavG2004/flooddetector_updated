import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useState, useEffect } from "react";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 20.5937, // Default latitude (India center)
  lng: 78.9629, // Default longitude
};

export default function MapView({ onLocationSelect }) {
  const [markerPosition, setMarkerPosition] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleMapClick = (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarkerPosition({ lat, lng });
    onLocationSelect(lat, lng);
  };

  // This effect ensures that the API key is logged correctly
  useEffect(() => {
    console.log("Map is loading...");
    console.log("Google Maps API Key:", process.env.REACT_APP_GOOGLE_MAPS_API_KEY); // Ensure API key is loaded
  }, []);

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={5}
      onClick={handleMapClick}
    >
      {markerPosition && <Marker position={markerPosition} />}
    </GoogleMap>
  );
}
