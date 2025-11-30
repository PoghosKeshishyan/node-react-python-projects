import { Routes, Route, Navigate } from 'react-router-dom';
import { PrivateRoutes } from './utils/PrivateRoutes';
import { HomePage } from './pages/HomePage';
import { AdminLayout } from './admin/components/AdminLayout';
import { AdminLoginPage } from './admin/pages/AdminLoginPage';
import { AdminDashboard } from "./admin/pages/AdminDashboard";
import { AdminAddPage } from './admin/pages/AdminAddPage';
import { AdminEditPage } from './admin/pages/AdminEditPage';
import { AdminCollectionFilesPage } from './admin/pages/AdminCollectionFilesPage';
import { AdminMessagesPage } from './admin/pages/AdminMessagesPage';

export function App() {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/admin/login' element={<AdminLoginPage />} />

        <Route path='/admin' element={<PrivateRoutes />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path='add' element={<AdminAddPage />} />
            <Route path='edit/:section/:id' element={<AdminEditPage />} />
            <Route path='collection_files' element={<AdminCollectionFilesPage />} />
            <Route path='messages' element={<AdminMessagesPage />} />
          </Route>
        </Route>

        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </div>
  );
}