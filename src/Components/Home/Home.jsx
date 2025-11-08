import React from "react";
import Banner from "../Pages/Banner";
import Letest from "../Pages/Letest";

const LetestPromise = fetch("http://localhost:3000/latest-products")
  .then((res) => res.json())

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Letest LetestPromise={LetestPromise}></Letest>
    </div>
  );
};

export default Home;
