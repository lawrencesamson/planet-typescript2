import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { Element } from "./routes/Router.jsx"

const App: React.FC = () => {
  return (
    <RouterProvider router={Element} />
  );
};

export default App;