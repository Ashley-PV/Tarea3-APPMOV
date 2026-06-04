import React, { useState } from 'react';

const Multiplicar = () => {
  const [num, setNum] = useState("");

  return (
    <div>
      <h2>Tabla de Multiplicar</h2>
      <input type="number" value={num} onChange={e => setNum(e.target.value)} />
      {num && (
        <ul>
          {Array.from({ length: 13 }, (_, i) => (
            <li key={i}>{num} x {i+1} = {num * (i+1)}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Multiplicar;
