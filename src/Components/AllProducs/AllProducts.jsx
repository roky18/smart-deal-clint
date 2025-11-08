import React, { useEffect, useState } from "react";
import Product from "../Product";

const AllProducts = () => {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/user")
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
      });
  }, []);
  return (
    <div>
      <h3 className="text-3xl flex justify-center font-bold text-pink-600 ">
        All Products:-{" "}
        <span className="text-purple-600">{allProducts.length}</span>
      </h3>
      <div className="grid grid-col-1 md:grid-cols-3 w-[1400px] mx-auto">
        {allProducts.map((r) => (
          <Product key={r._id} product={r}></Product>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
