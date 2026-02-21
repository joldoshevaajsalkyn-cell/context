import React from "react";
import Home from "../pages/home/Home";
import Admin from "../pages/admin/Admin";
import Contact from "../pages/contact/Contact";
import { Route, Routes } from "react-router-dom";

function MainRoutes() {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/admin",
      element: <Admin />,
    },
    {
      link: "/contact",
      element: <Contact />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
}

export default MainRoutes;
