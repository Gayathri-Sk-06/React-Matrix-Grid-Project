import React, { useState } from "react";

// GridCell Component
function GridCell({ row, col, isActive, toggleCell }) {
  return (
    <div
      onClick={() => toggleCell(row, col)}
      className={`w-10 h-10 border border-gray-300 flex items-center justify-center cursor-pointer transition-colors duration-300
        ${isActive ? "bg-blue-500" : "bg-white"}`}
    >
    </div>
  );
}

// Grid Component
function Grid({ rows, cols }) {
  const [activeCells, setActiveCells] = useState(
    Array.from({ length: rows }, () => Array(cols).fill(false))
  );

  const toggleCell = (row, col) => {
    const newGrid = activeCells.map((r, i) =>
      r.map((cell, j) => (i === row && j === col ? !cell : cell))
    );
    setActiveCells(newGrid);
  };

  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 2.5rem)` }}>
      {activeCells.map((row, rowIndex) =>
        row.map((isActive, colIndex) => (
          <GridCell
            key={`${rowIndex}-${colIndex}`}
            row={rowIndex}
            col={colIndex}
            isActive={isActive}
            toggleCell={toggleCell}
          />
        ))
      )}
    </div>
  );
}

// Main App Component
export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">React Matrix/Grid Visualization</h1>
      <Grid rows={10} cols={10} />
    </div>
  );
}
