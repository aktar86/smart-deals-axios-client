import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../pages/Home";
import Login from "../Login/Login";
import Register from "../Register/Register";
import Profile from "../component/Profile/Profile";
import PriverRoute from "../PriverRoute/PriverRoute";
import ProductDetails from "../component/ProductDetails/ProductDetails";
import MyProducts from "../component/MyProducts/MyProducts";
import CreateProduct from "../component/CreateProduct/CreateProduct";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "myproducts",
        element: (
          <PriverRoute>
            <MyProducts></MyProducts>
          </PriverRoute>
        ),
      },
      {
        path: "productdetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:4000/products/${params.id}`),
        element: (
          <PriverRoute>
            <ProductDetails></ProductDetails>
          </PriverRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <PriverRoute>
            <Profile></Profile>
          </PriverRoute>
        ),
      },
      {
        path: "createAProduct",
        element: (
          <PriverRoute>
            <CreateProduct></CreateProduct>
          </PriverRoute>
        ),
      },
    ],
  },
]);

export default router;
