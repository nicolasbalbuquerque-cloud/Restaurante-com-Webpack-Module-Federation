import React from 'react';

const PRATOS = [
  { id: 1, nome: '🧆 Filé Mignon ao Madeira', preco: 68.90, desc: 'Arroz piamontese e batatas rústicas.' },
  { id: 2, nome: '🍝 Fettuccine Frutos do Mar', preco: 74.50, desc: 'Camarão, lula e polvo ao pomodoro.' },
  { id: 3, nome: '🍔 Vintage Burger', preco: 42.00, desc: 'Blend 180g, cheddar e bacon crocante.' }
];

export default function Cardapio() {
  const adicionarAoPedido = (prato) => {
    const evento = new CustomEvent('ADICIONAR_PRATO', { detail: prato });
    window.dispatchEvent(evento);
  };

  return (
    <div style={{ backgroundColor: '#111', color: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #333' }}>
      <h2 style={{ color: '#ffc107', marginBottom: '20px', borderBottom: '2px solid #ffc107', paddingBottom: '10px' }}>🍽️ Menu Executivo</h2>
      <div style={{ display: 'grid', gap: '20px' }}>
        {PRATOS.map(prato => (
          <div key={prato.id} style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: '8px', border: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '1.2rem' }}>{prato.nome}</h3>
              <p style={{ margin: '0 0 10px 0', color: '#aaa', fontSize: '0.9rem' }}>{prato.desc}</p>
              <span style={{ color: '#ffc107', fontWeight: 'bold' }}>R$ {prato.preco.toFixed(2)}</span>
            </div>
            <button onClick={() => adicionarAoPedido(prato)} style={{ backgroundColor: '#ffc107', color: '#000', border: 'none', padding: '12px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Adicionar</button>
          </div>
        ))}
      </div>
    </div>
  );
}