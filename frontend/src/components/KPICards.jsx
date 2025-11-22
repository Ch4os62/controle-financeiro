import React from 'react';

export default function KPICards({ entries }) {
  const entrada = entries.filter(e => e.type === 'entrada').reduce((s, e) => s + Number(e.amount), 0);
  const saida = entries.filter(e => e.type === 'saida').reduce((s, e) => s + Number(e.amount), 0);
  const saldo = entrada - saida;
  return (
    <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
      <div style={{ border: '1px solid #ccc', padding: 12 }}>Entrada: {entrada.toFixed(2)}</div>
      <div style={{ border: '1px solid #ccc', padding: 12 }}>Saída: {saida.toFixed(2)}</div>
      <div style={{ border: '1px solid #ccc', padding: 12 }}>Saldo: {saldo.toFixed(2)}</div>
    </div>
  );
}
