import React from "react";
import LatestProducts from "../component/Profile/LatestProducts/LatestProducts";

const latestProductsPromise = fetch(
  "http://localhost:4000/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <LatestProducts
        latestProductsPromise={latestProductsPromise}
      ></LatestProducts>
    </div>
  );
};

export default Home;
