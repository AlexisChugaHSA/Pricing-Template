import { Line } from 'react-chartjs-2';
import React, { useEffect, useState } from 'react';
import axiosInstance from '../../api/axionConfig';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PriceTrendChart = ({ categoria, caracteristica, producto, empresa }) => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [analisis, setAnalisis] = useState({
    diferencia_porcentual: "",
    ultimo_cambio: "",
    analisis_detallado: "",
  });

  useEffect(() => {
    axiosInstance
      .get('/empresas/precios_tendencia/', {
        params: {
          categoria,
          caracteristica,
          producto,
          empresa,
        },
      })
      .then((response) => {
        // Set the chart data using the API response
        //console.log(response.data.labels)
        setChartData({
        //   labels: response.data.labels,
        //   datasets: response.data.datasets,
        labels: response.data.labels,
        datasets: [
            {
              label: 'USD',
              data: response.data.datasets,
              fill: false,
              backgroundColor: 'rgba(75,192,192,1)',
              borderColor: 'rgba(75,192,192,1)',
              tension: 0.4,
            },
          ],
        });
        setAnalisis({
            diferencia_porcentual: response.data.analisis.diferencia_porcentual,
            ultimo_cambio: response.data.analisis.ultimo_cambio,
            analisis_detallado: response.data.analisis.analisis_detallado,
        });
      })
      .catch((error) => {
        console.error('Error fetching data: ', error);
      });
  }, [categoria, caracteristica, producto, empresa]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Inteligencia de precios',
        font: {
          size: 10,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ margin: '0 auto', maxWidth: '100%' }}>
      <div style={{ height: '180px' }}>
        <Line data={chartData} options={options} />
      </div>
      <div style={{ marginTop: '10px', textAlign: 'justify', fontSize: '0.9rem'}}>
        {/* <p><strong>Variación porcentual:</strong> {analisis.diferencia_porcentual}</p>
        <p><strong>Último cambio:</strong> {analisis.ultimo_cambio}</p> */}
        <p>{analisis.analisis_detallado}</p>
      </div>
    </div>
  );
};

export default PriceTrendChart;
