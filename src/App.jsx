import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

import Login from './components/login/Login.jsx';
import Signup from './components/signup/Signup.jsx';
import Products from './components/products/Products.jsx';
import ProductDetails from './components/product-details/ProductDetails.jsx';
import Order from './components/order/Order.jsx';
import AuthLayout from './common/AuthLayout';
import AddProduct from './components/add-product/AddProduct.jsx';

import './App.css';
import ProductForm from './components/product-form/ProductForm';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'signup',
        element: <Signup />,
      },
      {
        index: true,
        path: 'products',
        element: <Products />,
      },
      {
        path: 'products/:id',
        element: <ProductDetails />,
      },
      {
        path: 'order',
        element: <Order />,
      },
      {
        path: 'add-product',
        element: <AddProduct />,
      },
      {
        path: 'products/edit/:productId',
        element: <ProductForm />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
