import axios from "axios";
import React from "react";
import Swal from "sweetalert2";
import UseAuth from "../../Hooks/UseAuth";

const CreateProduct = () => {
  const { user } = UseAuth();
  console.log(user);
  const handleCreateProductSubmit = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const photo = e.target.photourl.value;
    const min_price = e.target.min_price.value;
    const max_price = e.target.max_price.value;

    const newProduct = { title, photo, min_price, max_price };
    console.log(newProduct);

    axios.post("http://localhost:4000/products", newProduct).then((res) => {
      console.log(res);
      if (res.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your Product has been saved",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  return (
    <div className="max-w-11/12 mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create A Product</h1>

      <form
        onSubmit={handleCreateProductSubmit}
        className="space-y-4 max-w-xl mx-auto"
      >
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="title"
            className="w-full border p-3 rounded"
            placeholder="Product Name"
          />
        </div>

        <div>
          <label className="block mb-1">Image Url</label>
          <input
            type="text"
            name="photourl"
            className="w-full border p-3 rounded"
            placeholder="Image URL"
          />
        </div>

        <div>
          <label className="block mb-1">Min Price</label>
          <input
            type="number"
            name="min_price"
            className="w-full border p-3 rounded"
            placeholder="Minimum Price"
          />
        </div>

        <div>
          <label className="block mb-1">Max Price</label>
          <input
            type="number"
            name="max_price"
            className="w-full border p-3 rounded"
            placeholder="Max Price"
          />
        </div>

        <button
          type="submit"
          className="w-full btn-primary bg-black text-white py-3 rounded font-semibold"
        >
          Add A Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
