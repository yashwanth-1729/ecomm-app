import axios from "axios";
import { useState, useEffect } from "react";

function Admin() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products);
      })
  }, []);

  function storeData() {
    localStorage.setItem("jsonProducts", JSON.stringify(products));
    console.log("Data stored successfully");
  }

  return (
    <>
      <h1 className="heading-admin">Welcome to Admin panel</h1>
      <div>
        <button onClick={storeData}>Store Data</button>
      </div>
    </>
  );
}

export default Admin;