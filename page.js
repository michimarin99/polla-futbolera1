"use client";
import { useEffect, useState } from "react";

const jugadores = ["Lina", "Michelle", "Sabina", "Santiago"];
const marcadoresBase = [
  "0-0", "1-0", "1-1", "2-2", "2-0", "2-1", "3-0", "3-1", "3-2", "3-3",
];

function repartirMarcadores() {
  const shuffled = [...marcadoresBase].sort(() => Math.random() - 0.5);
  const reparto = {};
  jugadores.forEach((j) => (reparto[j] = []));
  shuffled.forEach((m, i) => {
    const jugador = jugadores[i % jugadores.length];
    reparto[jugador].push(m);
  });
  return reparto;
}

export default function Home() {
  const [reparto, setReparto] = useState(null);
  const [jugador, setJugador] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("repartoMarcadores");
    if (saved) {
      setReparto(JSON.parse(saved));
    } else {
      const nuevo = repartirMarcadores();
      setReparto(nuevo);
      localStorage.setItem("repartoMarcadores", JSON.stringify(nuevo));
    }
  }, []);

  if (!reparto) return <div className="p-6 text-xl">Cargando...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center mb-4">⚽ Polla Futbolera</h1>

        {!jugador ? (
          <div className="space-y-4">
            <p className="text-center">Selecciona tu nombre:</p>
            <div className="grid grid-cols-2 gap-2">
              {jugadores.map((j) => (
                <button
                  key={j}
                  onClick={() => setJugador(j)}
                  className="bg-blue-500 text-white py-2 px-4 rounded-xl hover:bg-blue-600"
                >
                  {j}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <h2 className="text-xl font-semibold">Hola {jugador} 👋</h2>
            <p className="text-gray-600">Estos son tus marcadores:</p>
            <ul className="space-y-2">
              {reparto[jugador].map((m) => (
                <li
                  key={m}
                  className="bg-gray-200 shadow rounded-xl py-2 px-4 text-lg"
                >
                  {m}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setJugador("")}
              className="bg-gray-500 text-white py-2 px-4 rounded-xl hover:bg-gray-600"
            >
              Cambiar jugador
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
