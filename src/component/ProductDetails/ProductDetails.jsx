import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import "./ProductDetails.css";
import axios from "axios";

const ProductDetails = () => {
  const product = useLoaderData();
  const bidModalRef = useRef(null);
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const {
    _id: productId,
    title,
    image,
    condition,
    usage,
    category,
    price_min,
    price_max,
    created_at,
    location,
    seller_contact,
    status,
    seller_image,
    seller_name,
    email,
    description,
  } = product;

  useEffect(() => {
    axios
      .get("http://localhost:4000/products/bids/${productId}")
      .then((res) => {
        console.log("Axios Data:", res);
      });
  }, [productId]);

  // useEffect(() => {
  //   fetch(`http://localhost:4000/products/bids/${productId}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log("bids data load:", data);
  //       setBids(data);
  //     });
  // }, [productId]);

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    const contact = e.target.contact.value;

    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      bid_price: Number(bid),
      buyer_contact: contact,
      status: "pending",
    };

    //data sent in to bidCollection on database
    fetch("http://localhost:4000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            icon: "success",
            title: "Your bid has been placed",
            showConfirmButton: false,
            timer: 1500,
          });

          //add data to state
          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => Number(b.bid_price) - Number(a.bid_price));
          setBids(newBids);
        }
      });
  };

  return (
    <div>
      {/* product info */}
      <div className="grid grid-cols-1 md:grid-cols-7 md:gap-10">
        {/* left side  */}
        <div className="md:col-span-3 p-2 flex flex-col ">
          <div className=" w-full h-[400px] rounded-xl bg-gray-200">
            <img className="w-full object-cover" src={image} alt="image" />
          </div>
          <div className="flex-1 mt-5 bg-white p-3 shadow-xl rounded-lg">
            <h3 className="text-2xl font-semibold mb-2">Product Description</h3>
            <span className="flex justify-between">
              <p>
                <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                  Condition:
                </span>{" "}
                {condition}
                <span>{""}</span>
              </p>
              <p>
                <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                  Usage Time:
                </span>{" "}
                <span>{usage}</span>
              </p>
            </span>
            <hr />
            <p className="mt-5 text-sm">
              {description}
              <br />
              <br />
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus,
              iste dolorum dolore asperiores, atque est nostrum culpa voluptatum
              provident unde in esse voluptates porro? Architecto molestias
              aliquam repellat molestiae,
              <br />
              <br /> tempora eius, in maxime perspiciatis debitis autem ex
              itaque voluptatibus consequuntur placeat atque quae nisi inventore
              officiis et sed.
            </p>
          </div>
        </div>

        {/* right side  */}
        <div className="md:col-span-4  p-2">
          {/* 1  */}
          <div>
            <div>
              <h3> Back To Products</h3>
            </div>
            <div className="mt-3">
              <h1 className="text-4xl font-bold">{title}</h1>
            </div>
            <div className="mt-3">
              <button className="bg-purple-200 text-center py-1 px-5 rounded-full">
                <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                  {category}
                </span>
              </button>
            </div>
          </div>
          {/* 2 */}
          <div className="bg-white p-5 my-5 rounded-lg shadow-lg">
            <h2 className=" text-2xl font-semibold text-green-600">
              $ {price_min} - {price_max}
            </h2>
            <p>Price starts from</p>
          </div>
          {/* 3 */}
          <div className="bg-white p-5 rounded-lg shadow-lg">
            <h2 className=" text-2xl font-semibold">Product Details</h2>
            <p>
              <span className="font-bold">Product ID:</span> {productId}
            </p>
            <p>
              <span className="font-bold">Posted:</span> {created_at}
            </p>
          </div>

          {/* 4 */}
          <div className="bg-white rounded-lg shadow-lg p-5 my-5">
            <h1 className=" text-2xl font-semibold">Seller Information</h1>
            <div className="flex gap-5 items-center mt-8">
              <div className="bg-gray-200 w-20 h-20 rounded-full overflow-hidden">
                {" "}
                <img src={seller_image} alt="Image" />
              </div>

              <span>
                <h3 className="text-xl font-semibold">{seller_name}</h3>
                <p>
                  <small>{email}</small>
                </p>
              </span>
            </div>
            <div className="space-y-2 mt-5 text-sm">
              <p>
                <span className="font-bold">Location:</span> {location}
              </p>
              <p>
                <span className="font-bold">Contact:</span> {seller_contact}
              </p>
              <p>
                <span className="font-bold">Status:</span>{" "}
                <span className="bg-orange-300 px-5 py-1 rounded-full">
                  {status}
                </span>
              </p>
            </div>
          </div>

          {/* 5 */}
          <div>
            <button onClick={handleBidModalOpen} className="btn-primary w-full">
              I Want buy This Product
            </button>

            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <dialog
              ref={bidModalRef}
              id="my_modal_5"
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box">
                <h3 className="font-bold text-[1.5rem] text-center mb-5 ">
                  Give Seller Your Offered Price
                </h3>
                <div>
                  <form onSubmit={handleBidSubmit} className="space-y-3">
                    <div className="flex justify-between">
                      {/* name  */}
                      <div className="p-2 space-y-2">
                        <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                          {" "}
                          Buyer Name
                        </label>
                        <input
                          className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
                          type="text"
                          readOnly
                          defaultValue={user.displayName}
                          name="name"
                        />
                      </div>

                      {/* Email  */}
                      <div className="p-2 space-y-2">
                        <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                          {" "}
                          Buyer Email
                        </label>
                        <input
                          className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
                          type="email"
                          name="email"
                          readOnly
                          defaultValue={user.email}
                        />
                      </div>
                    </div>
                    {/* Photo URL  */}
                    <div className="p-2 space-y-2">
                      <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                        {" "}
                        Buyer Image URL
                      </label>
                      <input
                        className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
                        type="text"
                        name="photo"
                        placeholder="https://...your_img_url"
                      />
                    </div>

                    {/* Price input */}
                    <div className="p-2 space-y-2">
                      <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                        {" "}
                        Place your Price
                      </label>
                      <input
                        className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
                        type="text"
                        name="bid"
                        placeholder="e.g. Artisan Roasters"
                      />
                    </div>

                    {/* Contact info  */}
                    <div className="p-2 space-y-2">
                      <label className="block bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                        {" "}
                        Contact Info
                      </label>
                      <input
                        className="border-2 rounded-sm p-2 w-full outline-0 border-[#632EE3] "
                        type="text"
                        name="contact"
                        placeholder="e.g. +1-555-1234"
                      />
                    </div>

                    {/* Contact info  */}
                    <div className="p-2 space-y-2">
                      <input
                        className="border-2 rounded-sm p-2 w-full btn-primary "
                        type="submit"
                        value="Submit Bid"
                      />
                    </div>
                  </form>
                </div>

                <div className="modal-action">
                  <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <div>
                      <button className="btn btn-outline ml-5">Close</button>
                    </div>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
      {/* bid for this products */}
      <div className="  mt-20">
        <h1 className="text-3xl font-bold py-5">
          Bid for this product:{" "}
          <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            {"0"}
            {bids.length}
          </span>
        </h1>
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
                <th className="p-2 ">Action</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid, index) => (
                <tr className=" py-2" key={bid._id}>
                  <td className="text-center">{index + 1}</td>
                  <td className="p-2">
                    <img
                      src={
                        bid.buyer_image ||
                        user?.photoURL ||
                        "/default-avatar.png"
                      }
                      className="w-15 h-15 rounded-full object-cover"
                    />
                  </td>
                  <td>{bid.buyer_name}</td>
                  <td>{user?.email}</td>
                  <td>{bid.bid_price}</td>
                  <td>{bid.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

// location,
// seller_contact,
// status,

// bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent
