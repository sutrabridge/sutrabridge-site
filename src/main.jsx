import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import '../styles.css';

const root = document.getElementById('root');
const initialYear = Number(root.dataset.renderedYear) || new Date().getFullYear();
const page = <StrictMode><App initialYear={initialYear} /></StrictMode>;

if (root.dataset.renderedYear) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}
