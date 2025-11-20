import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

const MyProducts = () => {
  const { user } = use(AuthContext);
  const [myProducts, setMyProducts] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axios
        .get("http://localhost:4000/bids?email=${user?.email}")
        .then((res) => {
          console.log("My products Data:", res.data);
          setMyProducts(res.data);
        });
    }
  }, [user]);

  // useEffect(() => {
  //   if (user?.email) {
  //     fetch(`http://localhost:4000/bids?email=${user?.email}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         console.log(data);
  //         setMyProducts(data);
  //       });
  //   }
  // }, [user]);

  const handleBidDelete = (id) => {
    fetch(`http://localhost:4000/bids/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.deletedCount) {
          //   alert("Delete Successfully");

          //remining products
          const reminingProducts = myProducts.filter(
            (product) => product._id !== id
          );
          setMyProducts(reminingProducts);
        }
      });
  };

  return (
    <div>
      <h1>My Products: {myProducts.length}</h1>

      {/* table area  */}
      <div className="bg-white">
        <table className="w-full border border-gray-300 text-left">
          <thead className="bg-purple-100">
            <tr>
              <th className="p-2 ">SL</th>
              <th className="p-2 ">Buyer Image</th>
              <th className="p-2 ">Name</th>
              <th className="p-2 ">Email</th>
              <th className="p-2 ">Bid Price</th>
              <th className="p-2 ">Status</th>
              <th className="p-2 ">Action</th>
            </tr>
          </thead>
          <tbody>
            {myProducts.map((myProduct, index) => (
              <tr className=" py-2" key={myProduct._id}>
                <td className="text-center">{index + 1}</td>
                <td className="p-2">
                  <img
                    src={user?.photoURL}
                    className="w-15 h-15 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </td>
                <td>{myProduct.buyer_name}</td>
                <td>{user?.email}</td>
                <td>{myProduct.bid_price}</td>
                <td>{myProduct.status}</td>
                <td>
                  <button
                    onClick={() => handleBidDelete(myProduct._id)}
                    className=" px-5 py-1 btn-primary"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProducts;
