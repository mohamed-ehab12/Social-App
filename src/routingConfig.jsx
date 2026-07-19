import { createBrowserRouter, RouterProvider } from "react-router-dom";

 import Layout from "./components/Layout/Layout";
import Register from "./pages/Register/Register";

import Posts from "./pages/Posts/Posts";
import Profile from "./pages/Profile/profile";
import Login from "./pages/Login/Login";
import Authguard from "./components/authgard/Authguard";
 import Authguard2 from "./components/authgard/Authguard2";
import PostDetails from "./pages/PostDetails/PostDetails";

// ─────────────────────────────────────────────────────────────────────────────
export  const router = createBrowserRouter([
  {path: "/", element: <Layout />,children: [


      {path: "/", element: ( <Authguard2 ><Posts/></Authguard2>   ), },

      {path: "PostDetails/:id", element: ( <Authguard2 ><PostDetails /></Authguard2>   ), },

      { path: "profile", element: (   <Authguard2> <Profile  /> </Authguard2>),},

      {path: "profile/:id", element:(<Authguard2><Profile /> </Authguard2> ),},

      {path:"login",element:( <Authguard> <Login /> </Authguard>),},
      {path: "register",element: (<Authguard><Register /> </Authguard> ),},
    ],
  },
]);

