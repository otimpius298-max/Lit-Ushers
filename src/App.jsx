import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import LayOut from "./components/navigation/LayOut";

export default function App(props) {
  

  const router = createBrowserRouter([
    {
      element: <LayOut/>,
      children:[
    {
      path: "/",
      element: <Home/>
    },
    {
      path: "/about",
      element: <About/>
    },
    {
      path: "/gallery",
      element: <Gallery/>
    },
    {
      path: "/testimonials",
      element: <Testimonials/>
    },
    {
      path: "/bookAppointment",
      element: <Appointment/>
    },
    {
      path: "/contact",
      element: <Contact/>
    },
    {
      path: "/services",
      element: <Services/>
    }
    ]
    }
  ])

  return (
    <>
  <RouterProvider router={router}></RouterProvider>
    </>
  );
}
