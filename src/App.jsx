import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from "./routes/MainLayout"
import CarouselComponent from "./components/pages/Home"
import Trips from "./components/pages/Trips";
import TripDetails from "./components/pages/TripDetails";
import Auth from "./components/pages/Login.jsx";


const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<MainLayout />,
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
          path:"auth",
          element: <Auth />
        }

      ]
    }
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};

export default App;