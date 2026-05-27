import React, { useState, useEffect } from "react";
import { Provider } from 'react-redux'
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import userContext from "./utils/userContext";
import appStore from "./utils/appStore";
const AppLayout = () => {
  const [userName, setUserName] = useState();
  useEffect(() => {
 const data = {
  name: "Dhanashri G",
 };
 setUserName(data.name);
  },[])
  return (
  <Provider store={appStore}>
    <userContext.Provider value={{loggedInUser : userName}}>
      <div className="app">
        <Header />
        {/* The Outlet renders the active route's component */}
        <Outlet />
        <Footer />
      </div>
    </userContext.Provider>
  </Provider>
  );
};

export default AppLayout;
