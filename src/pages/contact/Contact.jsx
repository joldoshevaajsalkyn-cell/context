import { useEffect, useState } from "react";
import scss from "./Contact.module.scss";
import { useProduct } from "../../context/MainContext";

const Contact = () => {
  const [count, setcount] = useState(0);
  const { readOrder, deleteOrder, orders } = useProduct();

  useEffect(() => {
    readOrder();
  }, []);

  return (
    <div id={scss.contact}>
      <div className="container">
        <div className={scss.contact_tema}>
          <h1>MY ORDERS</h1>
        </div>
        <div className={scss.contact}>
          {orders.map((item, index) => (
            <div className={scss.list}>
              <div key={index} className={scss.ord}>
                <img src={item.image} alt="" />
                <div className={scss.name}>
                  <h4>{item.name}</h4>
                  <h6>{item.price}$</h6>
                </div>
                <div className={scss.btnDel}>
                  <button onClick={() => deleteOrder(item.id)}>delete</button>
                  <div className={scss.countBtn}>
                    <button
                      onClick={() => setcount(count === 0 ? count : count - 1)}
                    >
                      -
                    </button>
                    <h5>{count}</h5>
                    <button onClick={() => setcount(count + 1)}>+</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Contact;
