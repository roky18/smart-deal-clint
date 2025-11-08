import React, { use } from "react";
import { Link } from "react-router";
import Product from "../Product";

const Letest = ({ LetestPromise }) => {
  const products = use(LetestPromise);
  console.log(products);
  //    title, price_min, price_max,

  return (
    <div>
      <h2 className="text-5xl p-4 justify-center flex font-bold">
        Resent<span className="text-primary"> Products</span>
      </h2>
      <div className="grid grid-col-1 md:grid-cols-3 w-[1400px] mx-auto">
        {products.map((product) => (
          <Product key={product._id} product={product}></Product>
        ))}
      </div>
    </div>
  );
};

export default Letest;
