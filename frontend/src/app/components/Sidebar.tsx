'use client';

import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface SidebarProps {
  selectedZone: string | null;
}

interface HuffData {
  zona: string;
  captacion_estimada: number;
  competidores: { nombre: string; captacion: number }[];
}

const Sidebar = ({ selectedZone }: SidebarProps) => {
  const [huffData, setHuffData] = useState<HuffData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedZone) {
      setLoading(true);
      fetch(`http://localhost:8000/huff-model?zona=${selectedZone}`)
        .then(response => response.json())
        .then(data => {
          setHuffData(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching Huff model data:', error);
          setLoading(false);
        });
    }
  }, [selectedZone]);

  const chartData = {
    labels: huffData ? ['Estimación Propia', ...huffData.competidores.map(c => c.nombre)] : [],
    datasets: [
      {
        label: 'Captación',
        data: huffData ? [huffData.captacion_estimada, ...huffData.competidores.map(c => c.captacion)] : [],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
    ],
  };

  return (
    <div className="w-1/3 p-4 bg-gray-100 h-full overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Análisis de Captación</h2>
      {selectedZone ? (
        loading ? (
          <p>Cargando datos para {selectedZone}...</p>
        ) : huffData ? (
          <div>
            <h3 className="text-lg font-semibold">{huffData.zona}</h3>
            <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' }, title: { display: true, text: `Captación para ${huffData.zona}` }}}}/>
          </div>
        ) : (
          <p>No se pudieron cargar los datos.</p>
        )
      ) : (
        <p>Haz clic en una zona del mapa para ver el análisis.</p>
      )}
    </div>
  );
};

export default Sidebar;