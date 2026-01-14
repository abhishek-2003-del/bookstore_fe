import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
//Returns a function that lets you navigate programmatically in the browser in response to user interactions or effects
import { googleLoginApi, loginUser, registerUser } from "../Services/allapi";
import { toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const Auth = ({ insideRegister }) => {
  const navigate = useNavigate();
  const [userData, setUserdata] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const onRegisterClick = async () => {
    try {
      if (
        userData.userName == "" ||
        userData.password == "" ||
        userData.email == ""
      ) {
        toast.error("Please fill the form");
      } else {
        let apiResponse = await registerUser(userData);
        if (apiResponse.status == 201) {
          toast.success("Succesfully Registered");
          navigate("/login");
        } else {
          toast.error(apiResponse.response.data.message);
        }
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const onLoginClick = async () => {
    try {
      let reqBody = {
        email: userData.email,
        password: userData.password,
      };
      let apiResponse = await loginUser(reqBody);
      console.log(apiResponse);
      if (apiResponse.status == 200) {
        toast.success("Successfull Login");
        if(apiResponse.data.existingUser.userType == 'admin'){
          navigate("/admin")
        }else{
          navigate("/")
        }
        localStorage.setItem("token", apiResponse.data.token);
        navigate("/");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const decodefn = async (credentialResponse)=>{
    let decodeddata = jwtDecode(credentialResponse.credential)
    console.log(decodeddata)

    let payload = {
      userName : decodeddata.name,
      email : decodeddata.email,
      proPic : decodeddata.picture
    }

    let apiResponse = await googleLoginApi(payload)
    console.log(apiResponse)

    if(apiResponse.status == 200 || apiResponse.status == 201){
      toast.success(apiResponse.data.message)
      localStorage.setItem('token',apiResponse.data.token)
      navigate('/')
    }else{
      toast.error(apiResponse.response.data.message)
    }

  }

  return (
    <div className="w-full h-screen bg-[url('https://img.freepik.com/free-photo/book-composition-with-open-book_23-2147690555.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-center flex flex-col items-center pt-10">
      <h1 className="text-4xl font-bold text-black font-serif mb-8">
        BOOK STORE
      </h1>

      <div className="w-[430px] bg-[#0b132b] text-white p-10 rounded-md text-center shadow-xl">
        <div className="text-4xl mb-3">
          <i className="fa fa-user"></i>
        </div>

        <h2 className="text-2xl mb-6">
          {insideRegister ? "Register" : "Login"}
        </h2>
        <input
          onChange={(e) => setUserdata({ ...userData, email: e.target.value })}
          type="email"
          placeholder="Email Id"
          className="w-full h-10 mt-4 rounded px-3 text-white text-[15px] outline-none"
        />

        <input
          onChange={(e) =>
            setUserdata({ ...userData, password: e.target.value })
          }
          type="password"
          placeholder="Password"
          className="w-full h-10 mt-4 rounded px-3 text-white text-[15px] outline-none"
        />

        {insideRegister && (
          <input
            onChange={(e) =>
              setUserdata({ ...userData, userName: e.target.value })
            }
            type="text"
            placeholder="Username"
            className="w-full h-10 mt-4 rounded px-3 text-white text-[15px] outline-none"
          />
        )}

        <div className="text-xs flex justify-between mt-1 px-1">
          <small>*Never share your password with others</small>
          <a href="#" className="text-gray-300">
            Forget Password
          </a>
        </div>

       
          {insideRegister ? (
            <button  className="w-full h-11 bg-green-700 mt-5 text-white text-lg rounded cursor-pointer" onClick={onRegisterClick}>Register</button>
          ) : (
            <button  className="w-full h-11 bg-green-700 mt-5 text-white text-lg rounded cursor-pointer" onClick={onLoginClick}>Login</button>
          )}
        {insideRegister ? (
          <div>
            <p className="mt-5 text-[15px]">Already an existing user?</p>
            <Link to={"/login"}>
              <p className="text-blue-500 font-bold">Login</p>
            </Link>
          </div>
        ) : (
          <div>
            <p className="mt-5 text-[15px]">Are you a New User?</p>
            <Link to={"/Register"}>
              <p className="text-blue-500 font-bold">Register</p>
            </Link>
          </div>
        )}
        <span className="mt-7">
          ...............................................or...............................................
        </span>
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            decodefn(credentialResponse);
          }}
          onError={() => {
            console.log("Login Failed");
          }}
        />
      </div>
    </div>
  );
};

export default Auth;
