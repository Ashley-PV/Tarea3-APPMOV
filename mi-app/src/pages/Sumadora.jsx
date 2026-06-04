import React, { useState } from 'react';

const Sumadora = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [resultado, setResultado] = useState(null);

  return (
    <div>
      <h2>Sumadora</h2>
      <input type="number" value={a} onChange={e => setA(+e.target.value)} />
      <input type="number" value={b} onChange={e => setB(+e.target.value)} />
      <button onClick={() => setResultado(a + b)}>Sumar</button>
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
};

export default Sumadora;
