import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { faVolumeHigh } from "@fortawesome/free-solid-svg-icons";
import { addBook, getUserDetails } from "../Services/allapi";
import { toast } from "react-toastify";
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import EditProfile from "../Components/EditProfile";


const Profile = () => {
  const [sellBookFlag, setSellBook] = useState(true);
  const [bookStatusFlag, setBookStatus] = useState(false);
  const [purchaseHistoryFlag, setPurchaseHistory] = useState(false);

  const [preview, setPreview] = useState(
    "https://img.freepik.com/premium-vector/file-upload-vector-icon-design-illustration_1174953-52388.jpg?semt=ais_hybrid&w=740&q=80"
  );

  const [previewArray, setPreviewArray] = useState([]);

      const [openModal, setOpenModal] = useState(true);
    const [email, setEmail] = useState("");
    const [userDetails,setUserDetails] = useState({})



  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imageUrl: "",
    price: 0,
    discountedPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadedImages: [],
  });

  useEffect(()=>{
    getUserData()
  },[])

  const onImageClick = (e) => {
    console.log(e.target.files[0]);
    let imgUrl = URL.createObjectURL(e.target.files[0]);

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    console.log(imgUrl);

    setPreview(imgUrl);
    setPreviewArray([...previewArray, imgUrl]);
  };

      function onCloseModal() {
    setOpenModal(false);
    setEmail("");
  }

  const onAddClick = async () => {
    try {
      let token = localStorage.getItem("token");


      //multi part form data is a way for a web form to send files and other information to server

      let headers = {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      };

      //FormData is used to encode the file uploading, if the request has file uploading we must pass the request body as FormData

      let reqBody = new FormData()

      for(let key in bookData){

        if(key != 'uploadedImages'){

          reqBody.append(key,bookData[key])

        }else{

          bookData.uploadedImages.forEach((eachImage)=>{
            reqBody.append('uploadedImages',eachImage)
          })

        }
      }
      toast.success("Success")
      let apiResponse = await addBook(reqBody,headers)
      console.log(apiResponse)

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong")
    }
  };


  const getUserData = async()=>{

    try {
      
      let token = localStorage.getItem('token')
      let header = {
        Authorization : `Bearer ${token}`
      }

      let apiResponse = await getUserDetails(header)
      if(apiResponse.status == 200){

        setUserDetails(apiResponse.data)
        
      }else{

        toast.error(apiResponse.response.data.message)

      }

    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }

  }

  return (
    <>
      <Header />

      <div className="bg-black h-52 relative">
        {/* <img
          src=""
          alt="Profile"
          className="absolute left-16 -bottom-20
                     w-40 h-40 
                     rounded-full 
                     border-4 border-white 
                     object-cover
                     shadow-lg"
        /> */}
      </div>

      <div className="mt-24 px-16">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Abhishek Shaji</h1>
          <EditProfile userDetails={userDetails} />
        </div>

        <p className="mt-4 text-lg text-gray-600 max-w-3xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore cumque
          doloribus deserunt eveniet optio molestias praesentium sed laborum
          eligendi at.
        </p>
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => {
            setSellBook(true);
            setBookStatus(false);
            setPurchaseHistory(false);
          }}
          className="hover:bg-blue-600 hover:text-white border p-2 rounded-2xl m-1"
        >
          Sell Book
        </button>
        <button
          onClick={() => {
            setSellBook(false);
            setBookStatus(true);
            setPurchaseHistory(false);
          }}
          className="hover:bg-blue-600 hover:text-white border p-2 rounded-2xl m-1"
        >
          Book Status
        </button>
        <button
          onClick={() => {
            setSellBook(false);
            setBookStatus(false);
            setPurchaseHistory(true);
          }}
          className="hover:bg-blue-600 hover:text-white border p-2 rounded-2xl m-1"
        >
          Purchase History
        </button>
      </div>

      {sellBookFlag && (
        <div className="bg-gray-400 m-10">
          <h1 className="text-4xl text-center m-5">Book Details</h1>
          <div className="flex justify-around">
            <div className="flex flex-col">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, title: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Title"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, author: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Author"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, noOfPages: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="number"
                placeholder="No Of Pages"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, imageUrl: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Image Url"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, price: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="number"
                placeholder="Price"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, discountedPrice: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="number"
                placeholder="Discounted Price"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, abstract: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Abstract"
              />
            </div>
            <div className="flex flex-col">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, publisher: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Publisher"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, language: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Language"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, isbn: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="ISBN"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, category: e.target.value })
                }
                className="bg-white text-black rounded-2xl w-100 my-3 p-2"
                type="text"
                placeholder="Category"
              />
              <label htmlFor="imgUpload">
                <input
                  onChange={(e) => onImageClick(e)}
                  className="hidden"
                  type="file"
                  name=""
                  id="imgUpload"
                />
                <img className="w-40" src={preview} alt="" />
              </label>
              {previewArray.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {previewArray.map((each) => (
                    <img className="w-25" src={each} alt="" />
                  ))}
                  {previewArray.length < 3 && (
                    <label htmlFor="plus">
                      <input
                        onChange={(e) => onImageClick(e)}
                        className="hidden"
                        type="file"
                        name=""
                        id="plus"
                      />
                      <img
                        className="w-10"
                        src="https://cdn-icons-png.flaticon.com/512/11527/11527831.png"
                        alt=""
                      />
                    </label>
                  )}
                </div>
              )}
              <div className="text-end">
                <button onClick={onAddClick} className="bg-red-500 p-3 rounded-3xl cursor-pointer mb-5 ">Submit</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {bookStatusFlag && <div>Book Status</div>}
      {purchaseHistoryFlag && <div>Purchase History</div>}

      

      <Footer />
    </>
  );
};

export default Profile;
