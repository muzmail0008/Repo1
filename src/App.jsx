import React, { useEffect, useState } from "react";
import loadingGif from "./assets/loading.gif";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Accounts from "./pages/Accounts";
import About from "./pages/About";
import { ToastContainer } from "react-toastify";
import { createContext } from "react";

import Gallery from "./pages/Gallery";
import PageNotFound from "./pages/PageNotFound";
import News from "./pages/News";
import Navbar from "./pages/component/Shared/Navbar";
import Footer from "./pages/component/Shared/Footer";

// funtion based  component

const App = () => {


  return (
    <>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="*" element={<PageNotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/news" element={<News />} />
        <Route path="/user/accounts" element={<Accounts />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
