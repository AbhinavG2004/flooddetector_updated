import axios from 'axios';

// Base URL for your API (update it with your backend URL if it's remote)
// If running locally, it's often something like 'http://localhost:8000' for FastAPI
const API_BASE_URL = 'http://localhost:8000'; // Adjust this if needed

// Function to handle flood risk prediction
export const predictFlood = async (latitude, longitude) => {
  try {
    // Make a POST request to the backend to get flood risk
    const response = await axios.post(`${API_BASE_URL}/predict-flood`, {
      latitude,
      longitude,
    });
    
    // If the request was successful, return the flood risk
    return response.data; // { flood_risk: 'High/Moderate/Low' }
  } catch (error) {
    // If an error occurs, log it and return a fallback message
    console.error('Error predicting flood risk:', error);
    return { flood_risk: 'Error: Unable to fetch data' };
  }
};

// Function to handle fetching soil moisture data
export const getSoilMoisture = async (latitude, longitude) => {
  try {
    // Make a POST request to the backend to get soil moisture
    const response = await axios.post(`${API_BASE_URL}/soil-moisture`, {
      latitude,
      longitude,
    });
    
    // If the request was successful, return the soil moisture data
    return response.data; // { soil_moisture: value, status: 'Dry/Moderate/High' }
  } catch (error) {
    // If an error occurs, log it and return a fallback message
    console.error('Error fetching soil moisture:', error);
    return { soil_moisture: 'Error', status: 'Error: Unable to fetch data' };
  }
};
