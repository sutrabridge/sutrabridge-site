import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

export function render(initialYear) {
  return renderToString(<App initialYear={initialYear} />);
}
