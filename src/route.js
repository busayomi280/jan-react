import { createBrowserRouter } from "react-router-dom";
import LandingPageLayout from "./Pages/Landingpages/LandingPageLayout";
import Home from "./Pages/Landingpages/Home";
import About from "./Pages/Landingpages/About";
import AuthCompo from "./Pages/Auth/AuthCompo";
import Register from "./Pages/Auth/Register";
import Signin from "./Pages/Auth/Signin";
import DataFetch from "./components/DataFetch";
import Blogs from "./Pages/blogs";
import CreateBlog from "./Pages/blogs/CreateBlog";
import SingleBlog from "./Pages/blogs/SingleBlog";
import Cars from "./Pages/Cars";
import CreateCar from "./Pages/Cars/Createcar";
import SingleCar from "./Pages/Cars/SingleCar";
import EditCar from "./Pages/Cars/EditCar";
import EditBlog from "./Pages/blogs/EditBlog";
import FormComponent from "./Pages/form";
import Dashboard from "./Pages/dashboard";
import DashboardLayout from "./Pages/dashboard/DashboardLayout";
import Products from "./Pages/Products";
import UsersProducts from "./Pages/Products/UsersProducts";
import SingleProduct from "./Pages/Products/SingleProduct";
import Updateproducts from "./Pages/Products/Updateproducts";
import DeleteProduct from "./Pages/Products/DeleteProducts";
import CreateProduct from "./Pages/Products/CreateProduct";
import AdminLandingPage from "./Pages/admin";
import AdminLayout from "./Pages/admin/AdminLayout";
import Users from "./Pages/admin/Users";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: LandingPageLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "blogs", Component: Blogs },
      { path: "datafetch", Component: DataFetch },
      { path: "create-blog", Component: CreateBlog },
      { path: "blog/:id", Component: SingleBlog },
      { path: "blogs/:id/edit", Component: EditBlog },
      { path: "cars", Component: Cars },
      { path: "cars/create", Component: CreateCar },
      { path: "cars/:id", Component: SingleCar },
      { path: "cars/:id/edit", Component: EditCar },
      { path: "products", Component:Products},
      { path: "products/create", Component:CreateProduct},
      { path: "products/:id", Component: SingleProduct},
      { path: "products/:id/update", Component: Updateproducts},
      { path: "products/:id/delete", Component: DeleteProduct},
      { path: "/form", Component:FormComponent},
    ],
  },
  {
    path: "/auth",
    Component: AuthCompo,
    children: [
      { index: true, Component: Register },
      { path: "signin", Component: Signin },
    ],
  },
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
     {index: true, Component: Dashboard},
     {path: 'user', Component: UsersProducts}
    ]

  },
 
  {
    path: '/admin',
    Component: AdminLayout,
    children:[
      {index:true, Component:AdminLandingPage},
      {path: 'users', Component: Users},
      {path: 'products', Component: Products},
    ]
  }
]);
