import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ComparePage } from './pages/ComparePage';
import { ProductDetailPage } from './pages/ProductDetailPage';


export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'compare', Component: ComparePage },
      { path: 'product/:id', Component: ProductDetailPage },
    ],
  },
]);
