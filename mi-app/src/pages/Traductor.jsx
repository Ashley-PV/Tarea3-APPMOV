import React, { useState } from 'react';

function numeroALetras(num) {
  const unidades = ["","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
  const especiales = ["diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve"];
  const decenas = ["","diez","veinte","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
  const centenas = ["","cien","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];

  if(num === 1000) return "mil";
  if(num < 10) return unidades[num];
  if(num < 20) return especiales[num-10];
  if(num < 100) {
    let d = Math.floor(num/10);
    let u = num%10;
    return u === 0 ? decenas[d] : `${decenas[d]} y ${unidades[u]}`;
  }
  if(num < 1000) {
    let c = Math.floor(num/100);
    let resto = num % 100;
    return resto === 0 ? centenas[c] : `${centenas[c]} ${numeroALetras(resto)}`;
  }
  return "";
}

const Traductor = () => {
  const [num, setNum] = useState("");
  const [texto, setTexto] = useState("");

  return (
    <div>
      <h2>Traductor de Números a Letras</h2>
      <input type="number" min="1" max="1000" value={num} onChange={e => setNum(e.target.value)} />
      <button onClick={() => setTexto(numeroALetras(parseInt(num)))}>Traducir</button>
      {texto && <p>En letras: {texto}</p>}
    </div>
  );
};

export default Traductor;
