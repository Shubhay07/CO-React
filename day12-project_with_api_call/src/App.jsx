import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import Navbar from "./componetes/Navbar";
import ProductCard from "./componetes/ProductCard";

const App = () => {
  const [productsData, setProductsData] = useState([]);
  console.log("productsData:", productsData);
  const getProductsData = async () => {
    try {
      let res = await axios("https://fakestoreapi.com/products");

      setProductsData(res.data);
      // let products = await res.json();
      // console.log('products:', products)
    } catch (error) {
      console.log("Error  in api:", error);
    }
  };

  //so why we use useeffrct the product repeted againg and agian so we want to run one time so we use useeffect and pass empty array as second argument so it will run only one time
  useEffect(() => {
    getProductsData();
  }, []);

  return (
    <div className="h-screen  flex flex-col gap-4 p-2">
      <Navbar />

      <div className="flex flex-wrap  gap-6 p-4">
        {productsData.map((elem) => {
          return <ProductCard product={elem} key={elem.id} />;
        })}
      </div>
    </div>
  );
};

export default App;
