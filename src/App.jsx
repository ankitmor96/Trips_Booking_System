import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from "./routes/MainLayout"
import CarouselComponent from "./components/pages/Home"

import TripDetails from "./components/pages/TripDetails";
import Auth from "./components/pages/Login.jsx";
import { lazy, Suspense } from "react";
import Loader from "./components/ui/Loder.jsx";
import Booking from "./components/pages/Booking.jsx";
import ProtectedRoute from "./routes/ProtectedRoutes.jsx";
import MyBooking from "./components/pages/MyBooking.jsx";


const Trips = lazy(() => import("./components/pages/Trips.jsx"));


const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CarouselComponent />
        },
        {
          path: "trips",
          element: <Trips />
        },
        {
          path: "trips/:id",
          element: <TripDetails />
        },
        {
          path: "auth",
          element: <Auth />
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "booking/:id",
              element: <Booking />
            },
            {
              path:"MyBooking",
              element: <MyBooking />
            }
          ],
        },

      ]
    }
  ]);

  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};


export default App;