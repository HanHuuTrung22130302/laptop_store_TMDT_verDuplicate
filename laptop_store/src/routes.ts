import { createBrowserRouter } from 'react-router'; // hoặc 'react-router-dom'
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ComparePage } from './pages/ComparePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

// 1. Import thêm 4 trang Auth & Profile
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout, // Layout bọc ngoài (Header, Footer)
    children: [
      { index: true, Component: HomePage },
      { path: 'compare', Component: ComparePage },
      { path: 'product/:id', Component: ProductDetailPage },

      // 2. Thêm các route mới vào đây
      { path: 'login', Component: LoginPage },
      { path: 'register', Component: RegisterPage },
      { path: 'forgot-password', Component: ForgotPasswordPage },
      { path: 'profile', Component: ProfilePage },
    ],
  },
]);