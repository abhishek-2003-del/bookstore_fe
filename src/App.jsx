import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Books from "./Pages/Books";
import Contact from "./Pages/Contact";
import Auth from "./Pages/Auth";
import Pnf from "./Pages/Pnf";
import { useState } from "react";
import Loader from "./Components/Loader";
import { ToastContainer } from "react-toastify";
import Profile from "./Pages/Profile";
import SingleBook from "./Pages/SingleBook";
import AdminHome from "./admin/pages/AdminHome";
import PaymentSuccess from "./Components/PaymentSuccess";
import PaymentFailure from "./Components/PaymentFailure";


function App() {
  const [showHome, setShowHome] = useState(false);

  setTimeout(() => {
    setShowHome(true);
  }, 3000);

  return (
    <>
      <Routes>
        <Route path="/" element={showHome ? <Home /> : <Loader />} />
        <Route path="/books" element={<Books />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/profile" element={<Profile/>} />

        <Route path="/view/:id/book" element={<SingleBook/>}/>

        <Route path="/admin" element={<AdminHome/>}/>
        <Route path="/payment-success" element={<PaymentSuccess/>}/>
        <Route path="/payment-failure" element={<PaymentFailure/>}/>
  
        <Route path="/*" element={<Pnf />} />

      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
}

export default App;
