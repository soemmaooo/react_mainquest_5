import Layout from '../App';
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Carts from '../pages/Carts';
import NotFound404 from '../pages/NotFound404';

const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'products',
        element: <Products />,
      },
      {
        path: 'products/:id',
        element: <ProductDetail />,
      },
      {
        path: 'carts',
        element: <Carts />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound404 />,
  },
];

export default routes;
