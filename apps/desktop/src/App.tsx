import { RouterProvider } from "react-router-dom";
import { hashRouter } from "@kiyok/shared";

function App() {
  return <RouterProvider router={hashRouter} />;
}

export default App;
