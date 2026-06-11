import React, { useState, useEffect } from 'react';

export default function Pedido() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const escutarEvento = (e) => setItens((atuais) => [...atuais, e.detail]);
    window.addEventListener('ADICIONAR_PRATO', escutarEvento);
    return () => window.removeEventListener('ADICIONAR_PRATO', escutarEvento);
  }, []);

  const total = itens.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div style={{ backgroundColor: '#111', color: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #333', minHeight: '300px' }}>
      <h2 style={{ color: '#ffc107', marginBottom: '20px', borderBottom: '2px solid #ffc107', paddingBottom: '10px' }}>🛒 Seu Pedido</h2>
      {itens.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center' }}>Nenhum item adicionado ainda.</p>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {itens.map((item, i) => (
              <li key={i} style={{ padding: '10px 0', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between' }}>
                <span>{item.nome}</span>
                <span style={{ color: '#ffc107', fontWeight: 'bold' }}>R$ {item.preco.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #333', paddingTop: '15px', fontWeight: 'bold', fontSize: '1.2rem' }}>
            <span>Total:</span><span style={{ color: '#ffc107' }}>R$ {total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}