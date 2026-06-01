import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import 'antd/dist/reset.css';
import AdminPrivateRoute from './components/AdminPrivateRoute';
import AdminLayout from './layout/AdminLayout';
import AdminLoginPage from './pages/AdminLoginPage';
import DashboardPage from './pages/DashboardPage';
import UserListPage from './pages/users/UserListPage';
import UserFormPage from './pages/users/UserFormPage';
import ChampionListPage from './pages/champions/ChampionListPage';
import ChampionFormPage from './pages/champions/ChampionFormPage';
import BuildGuidePage from './pages/champions/BuildGuidePage';
import ItemListPage from './pages/items/ItemListPage';
import ItemFormPage from './pages/items/ItemFormPage';
import RuneListPage from './pages/runes/RuneListPage';
import RuneFormPage from './pages/runes/RuneFormPage';
import PostListPage from './pages/posts/PostListPage';
import PostFormPage from './pages/posts/PostFormPage';
import PostCategoryPage from './pages/postCategories/PostCategoryPage';
import CourseListPage from './pages/courses/CourseListPage';
import CourseFormPage from './pages/courses/CourseFormPage';
import LessonListPage from './pages/lessons/LessonListPage';
import OrderListPage from './pages/orders/OrderListPage';
import OrderDetailPage from './pages/orders/OrderDetailPage';
import PaymentListPage from './pages/payments/PaymentListPage';
import ReviewListPage from './pages/reviews/ReviewListPage';
import CommentListPage from './pages/comments/CommentListPage';
import VoucherPage from './pages/vouchers/VoucherPage';
import BannerPage from './pages/banners/BannerPage';
import StatsPage from './pages/stats/StatsPage';

function AdminApp() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677FF',
          colorInfo: '#0EA5E9',
          colorSuccess: '#16A34A',
          colorWarning: '#D97706',
          colorError: '#DC2626',
          colorBgBase: '#F5F7FB',
          colorBgContainer: '#FFFFFF',
          colorBgElevated: '#FFFFFF',
          colorBorder: '#D8DEE9',
          colorText: '#172033',
          colorTextSecondary: '#64748B',
          borderRadius: 8,
          fontFamily: "'Segoe UI', Arial, sans-serif",
        },
        components: {
          Layout: {
            siderBg: '#FFFFFF',
            headerBg: '#FFFFFF',
            bodyBg: '#F5F7FB',
          },
          Menu: {
            itemSelectedBg: '#E8F1FF',
            itemSelectedColor: '#1677FF',
          },
        },
      }}
    >
      <div className="adminLightTheme">
        <BrowserRouter>
    <Routes>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={(
          <AdminPrivateRoute>
            <AdminLayout />
          </AdminPrivateRoute>
        )}
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="users" element={<UserListPage />} />
        <Route path="users/create" element={<UserFormPage />} />
        <Route path="users/:id/edit" element={<UserFormPage />} />
        <Route path="champions" element={<ChampionListPage />} />
        <Route path="champions/create" element={<ChampionFormPage />} />
        <Route path="champions/:id/edit" element={<ChampionFormPage />} />
        <Route path="champions/:championId/build-guide" element={<BuildGuidePage />} />
        <Route path="items" element={<ItemListPage />} />
        <Route path="items/create" element={<ItemFormPage />} />
        <Route path="items/:id/edit" element={<ItemFormPage />} />
        <Route path="runes" element={<RuneListPage />} />
        <Route path="runes/create" element={<RuneFormPage />} />
        <Route path="runes/:id/edit" element={<RuneFormPage />} />
        <Route path="posts" element={<PostListPage />} />
        <Route path="posts/create" element={<PostFormPage />} />
        <Route path="posts/:id/edit" element={<PostFormPage />} />
        <Route path="post-categories" element={<PostCategoryPage />} />
        <Route path="courses" element={<CourseListPage />} />
        <Route path="courses/create" element={<CourseFormPage />} />
        <Route path="courses/:id/edit" element={<CourseFormPage />} />
        <Route path="courses/:id/lessons" element={<LessonListPage />} />
        <Route path="orders" element={<OrderListPage />} />
        <Route path="orders/:id" element={<OrderDetailPage />} />
        <Route path="payments" element={<PaymentListPage />} />
        <Route path="reviews" element={<ReviewListPage />} />
        <Route path="comments" element={<CommentListPage />} />
        <Route path="vouchers" element={<VoucherPage />} />
        <Route path="banners" element={<BannerPage />} />
        <Route path="stats" element={<StatsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
        </BrowserRouter>
      </div>
    </ConfigProvider>
  );
}

export default AdminApp;
