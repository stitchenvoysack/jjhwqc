// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './App';

export const render = () => renderToStaticMarkup(<App />);
