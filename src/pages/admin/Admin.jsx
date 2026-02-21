import { useState } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Admin.module.scss";

function Admin() {
  const { addTask } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const hundlSave = () => {
    const obj = {
      name: name,
      price: price,
      image: image,
      id: Date.now(),
    };
    addTask(obj);
    setName("");
    setPrice("");
    setImage("");
  };
  return (
    <div id={scss.header}>
      <div className={scss.container}>
        <div className={scss.header_tema}>
          <h1>CREATE PRODUCT</h1>
        </div>
        <div className={scss.header}>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            placeholder="name"
          />
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            type="text"
            placeholder="price"
          />
          <input
            onChange={(e) => setImage(e.target.value)}
            value={image}
            type="text"
            placeholder="URL"
          />
          <button onClick={hundlSave}>CREATE</button>
        </div>
      </div>
    </div>
  );
}

export default Admin;
