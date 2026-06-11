import React, { Suspense } from 'react';

const CardapioRemoto = React.lazy(() => import('microCardapio/CardapioComponent'));
const PedidoRemoto = React.lazy(() => import('microPedido/PedidoComponent'));

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#0a0a0a', minHeight: '100vh', color: '#fff', margin: 0 }}>
      <header style={{ backgroundColor: '#111', padding: '20px', borderBottom: '1px solid #222', textAlign: 'center' }}>
         <h1 style={{ margin: 0, letterSpacing: '2px' }}>VINTAGE<span style={{ color: '#ffc107' }}>BISTRO</span></h1>
      </header>
      <main style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <Suspense fallback={<div style={{ color: '#ffc107' }}>Carregando Cardápio...</div>}>
          <CardapioRemoto />
        </Suspense>
        <Suspense fallback={<div style={{ color: '#ffc107' }}>Carregando Pedido...</div>}>
          <PedidoRemoto />
        </Suspense>
      </main>
    </div>
  );
}