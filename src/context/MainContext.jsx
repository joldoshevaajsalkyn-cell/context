import React, { createContext, useContext, useState } from "react";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [orders, setOrders] = useState([]);

  const addTask = (newTask) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data.push(newTask);
    localStorage.setItem("p", JSON.stringify(data));
    readTask();
  };

  const readTask = () => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    setProduct(data);
  };

  const deleteTask = (id) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("p", JSON.stringify(data));
    readTask();
  };

  const addOrder = (newOrder) => {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data.push(newOrder);
    localStorage.setItem("order", JSON.stringify(data));
    readOrder();
  };
  const readOrder = () => {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    setOrders(data);
  };
  const deleteOrder = (id) => {
    let data = JSON.parse(localStorage.getItem("order")) || [];
    data = orders.filter((item) => item.id !== id);
    localStorage.setItem("order", JSON.stringify(data));
    readOrder();
  };
  const values = {
    addTask,
    product,
    readTask,
    deleteTask,
    addOrder,
    orders,
    readOrder,
    deleteOrder,
  };
  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
