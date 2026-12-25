import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './routes/MainLayout';
import Home from './components/pages/Home';
import TripDetails from './components/pages/TripDetails';
import Auth from './components/pages/Login';
import Booking from './components/pages/Booking';
import MyBooking from './components/pages/MyBooking';
import ProtectedRoute from './routes/ProtectedRoutes';
import Loader from './components/ui/Loder';
import ErrorPage from './components/ui/Error';

const Trips = lazy(() => import('./components/pages/Trips'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'trips',
        element: (
          <Suspense fallback={<Loader label="Loading destinations..." />}>
            <Trips />
          </Suspense>
        ),
      },
      {
        path: 'trips/:id',
        element: <TripDetails />,
      },
      {
        path: 'auth',
        element: <Auth />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'booking/:id',
            element: <Booking />,
          },
          {
            path: 'MyBooking',
            element: <MyBooking />,
          },
          {
            path: 'my-bookings',
            element: <MyBooking />,
          },
        ],
      },
      {
        path: '*',
        element: <ErrorPage />,
      },
    ],
  },
]);

const App = () => {
  return (
    <Suspense fallback={<Loader label="Loading Wanderly..." />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
