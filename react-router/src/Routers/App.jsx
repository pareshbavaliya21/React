import { useState } from "react";
import { Outlet } from "react-router-dom";
import "./App.css";

import Footer from "../Components/Footer";
import Header from "../Components/Header";

import Sidebar from "../Components/Sidebar";
import PostListProvider from "../Store/post-list-store";

function App() {
  const [selecttab, setselectedtab] = useState("Home");

  return (
    <PostListProvider>
      <div className="app-container">
        <Sidebar></Sidebar>
        <div className="content">
          <Header></Header>
          <Outlet></Outlet>
          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
