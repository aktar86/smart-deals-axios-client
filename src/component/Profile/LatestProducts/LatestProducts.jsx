import React, { use } from "react";
import Products from "../../Products/Products";

const LatestProducts = ({ latestProductsPromise }) => {
  const products = use(latestProductsPromise);
  console.log(products);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-5">
        Recent{" "}
        <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          Products
        </span>
      </h1>
      <div className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          <Products key={product._id} product={product}></Products>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;

// image, title, price_min , price_max,
