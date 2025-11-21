import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Login from "./components/login/Login.jsx";
import Register from "./components/register/Register.jsx";
import Home from "./components/home/Home.jsx";
import './index.css';
import './styles/globals.css';


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/">
      <Route path="" element= {<App/>}/>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      </Route>
    </>
  )
);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router}>
  
  </RouterProvider>
);
