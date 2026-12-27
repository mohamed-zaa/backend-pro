import { Navigate, Route, Routes } from 'react-router'

import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import DashboardPage from './pages/auth/dashboard/DashboardPage'

import ProtectedRoute from './components/auth/protectedRoute'
import AdminProtectedRoute from './components/auth/AdminProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path='/Login' element={<LoginPage />} />

      <Route path='/Register' element={<RegisterPage />} />

      <Route
        path='/dashboard'
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path='/admin'
        element={
          <AdminProtectedRoute>
            <DashboardPage />
          </AdminProtectedRoute>
        }
      />

      <Route path='/' element={<Navigate to="/Login" replace />} />
    </Routes>
  )
}

export default App