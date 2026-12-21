import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from '../features/auth/RequireAuth'
import { MainLayout } from '../layouts/MainLayout'
import { CustomersPage } from '../pages/CustomersPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { QuoteDetailPage } from '../pages/QuoteDetailPage'
import { QuotesPage } from '../pages/QuotesPage'
import { RateBookPage } from '../pages/RateBookPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/quotes" replace /> },
          { path: 'quotes', element: <QuotesPage /> },
          { path: 'quotes/:id', element: <QuoteDetailPage /> },
          { path: 'customers', element: <CustomersPage /> },
          { path: 'rate-book', element: <RateBookPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
