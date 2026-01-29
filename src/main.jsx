import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './assets/all.scss';
import routes from './routes/index.jsx';
import { createHashRouter, RouterProvider } from 'react-router-dom';

const router = createHashRouter(routes);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
);
