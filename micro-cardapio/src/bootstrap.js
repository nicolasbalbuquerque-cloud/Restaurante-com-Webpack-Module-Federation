import React from 'react';
import { createRoot } from 'react-dom/client';
import Cardapio from './components/Cardapio';

const root = createRoot(document.getElementById('root'));
root.render(<Cardapio />);