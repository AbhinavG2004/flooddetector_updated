import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useState, useEffect } from "react";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function SoilMoisturePage({ soilHistory }) {
  const [floodRisk, setFloodRisk] = useState('higher'); // Set default flood risk to 'higher'

  // Function to generate random data based on the flood risk level
  const generateData = (riskLevel) => {
    if (riskLevel === 'higher') {
      return [
        { depth: 0.2, moisture: Math.floor(Math.random() * (80 - 20 + 1)) + 20 },
        { depth: 0.4, moisture: Math.floor(Math.random() * (80 - 20 + 1)) + 20 },
        { depth: 0.6, moisture: Math.floor(Math.random() * (80 - 20 + 1)) + 20 },
        { depth: 0.8, moisture: Math.floor(Math.random() * (80 - 20 + 1)) + 20 },
        { depth: 1.0, moisture: Math.floor(Math.random() * (80 - 20 + 1)) + 20 }
      ];
    } else if (riskLevel === 'moderate') {
      return [
        { depth: 0.2, moisture: Math.floor(Math.random() * (40 - 10 + 1)) + 10 },
        { depth: 0.4, moisture: Math.floor(Math.random() * (40 - 10 + 1)) + 10 },
        { depth: 0.6, moisture: Math.floor(Math.random() * (40 - 10 + 1)) + 10 },
        { depth: 0.8, moisture: Math.floor(Math.random() * (40 - 10 + 1)) + 10 },
        { depth: 1.0, moisture: Math.floor(Math.random() * (40 - 10 + 1)) + 10 }
      ];
    } else {
      return [
        { depth: 0.2, moisture: Math.floor(Math.random() * (20 - 0 + 1)) },
        { depth: 0.4, moisture: Math.floor(Math.random() * (20 - 0 + 1)) },
        { depth: 0.6, moisture: Math.floor(Math.random() * (20 - 0 + 1)) },
        { depth: 0.8, moisture: Math.floor(Math.random() * (20 - 0 + 1)) },
        { depth: 1.0, moisture: Math.floor(Math.random() * (20 - 0 + 1)) }
      ];
    }
  };

  const chartData = {
    labels: ['0.2 m (2022)', '0.4 m (2023)', '0.6 m (2024)', '0.8 m (2025)', '0.9 m (2026)'], // X-axis labels
    datasets: [
      {
        label: "Soil Moisture (%)",
        data: generateData(floodRisk).map(item => item.moisture), // Data based on flood risk
        backgroundColor: floodRisk === 'higher' ? 'rgba(255, 99, 132, 0.6)' : floodRisk === 'moderate' ? 'rgba(255, 159, 64, 0.6)' : 'rgba(75, 192, 192, 0.6)',
        borderColor: floodRisk === 'higher' ? 'rgba(255, 99, 132, 1)' : floodRisk === 'moderate' ? 'rgba(255, 159, 64, 1)' : 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        title: {
          display: true,
          text: "Depth of Soil (m)"
        }
      },
      y: {
        title: {
          display: true,
          text: "Soil Moisture (%)"
        },
        min: 0,
        max: 100
      }
    }
  };

  return (
    <div style={{ width: "85%", margin: "auto" }}>
      <h2>📈 Soil Moisture Trend by Depth</h2>
      

      <Bar data={chartData} options={options} />
    </div>
  );
}
