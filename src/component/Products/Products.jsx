import React from "react";
import { Link } from "react-router";

const Products = ({ product }) => {
  const { _id, image, title, price_min, price_max } = product;
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex  flex-col">
      <img
        className="h-[300px] bg-gray-300 rounded-2xl  mb-2"
        src={image}
        alt="Product Image"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-xl">{title}</h3>
        <p className="text-lg font-medium bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent my-1">
          ${price_min} - ${price_max}
        </p>
      </div>

      <Link
        to={`/productdetails/${product._id}`}
        className="btn-primary w-full"
      >
        View Details
      </Link>
    </div>
  );
};

export default Products;
