import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const Authcontext = createContext();

export default function Authcontextprovider({ children }) {
  const [token, settoken] = useState(localStorage.getItem("token"));
  const [Userdata, setUserdata] = useState();

  const updateToken = (newToken) => {
    localStorage.setItem("token", newToken);
    settoken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    settoken(null);
  };

 async function GetLoggedUserData() {
  try {
    const res = await axios.get(
      "https://route-posts.routemisr.com/users/profile-data",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );


setUserdata(res.data.data.user);  

  } catch (err) {
    console.log(err);
  }
}
  useEffect(() => {

      GetLoggedUserData();
    }
  , []);

  return (
    <Authcontext.Provider value={{ token, settoken: updateToken, Userdata, logout }}>
      {children}
    </Authcontext.Provider>
  );
}