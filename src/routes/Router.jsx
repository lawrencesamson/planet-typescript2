import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import Destination from "../pages/Destination";
import Crew from "../pages/Crew";
import Technology from "../pages/Technology";



export const Element = createBrowserRouter([
   {
      path: "/",
      element: <Layout />,
      children: [
         {
            index: true,
            element: <Home />,
         },
         {
            path: "/destination",
            element: <Destination />
         },
         {
            path: "/crew",
            element: <Crew />
         },
         {
            path: "/Technology",
            element: <Technology />
         },
      ],
   },
]);