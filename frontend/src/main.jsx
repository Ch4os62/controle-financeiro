import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // se usar tailwind, crie esse arquivo

createRoot(document.getElementById('root')).render(<App />);
