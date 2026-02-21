import { useEffect } from "react";
import scss from "./Home.module.scss";
import { useProduct } from "../../context/MainContext";

const Home = () => {
  const { product, readTask, deleteTask, addOrder } = useProduct();
  useEffect(() => {
    readTask();
  }, []);

  return (
    <div id={scss.home}>
      <div className="container">
        <div className={scss.home_tema}>
          <h1>CARS</h1>
        </div>
        <div className={scss.home}>
          {product.map((item, index) => (
            <div className={scss.list}>
              <div key={index}>
                <img src={item.image} alt="" />
                <h5>{item.name}</h5>
                <h4>{item.price}$</h4>
                <div className={scss.botton}>
                  <button
                    onClick={() => {
                      addOrder({ ...item });
                    }}
                  >
                    to order
                  </button>
                  <div className={scss.btnDel}>
                    <button onClick={() => deleteTask(item.id)}>delete</button>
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

export default Home;
