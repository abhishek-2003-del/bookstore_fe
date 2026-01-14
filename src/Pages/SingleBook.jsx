import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../Components/Header";
import { buyBook, getSingleBook } from "../Services/allapi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { baseUrl } from "../Services/baseUrl";
import {loadStripe} from '@stripe/stripe-js';
import { toast } from "react-toastify";

const SingleBook = () => {
  let { id } = useParams();
  const [bookData, setBookData] = useState({});
  const [openModal, setOpenModal] = useState(false);
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let token = localStorage.getItem("token");
      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiResponse = await getSingleBook(id, header);
      if (apiResponse.status == 200) {
        console.log(apiResponse);
      }
      setBookData(apiResponse.data.singleBook);
    } catch (error) {
      console.log(error);
    }
  };

  const onBuyClick = async ()=>{
    try {
      
      const stripe = await loadStripe('pk_test_51SochOGT2viwWXvY1D9aEcstgeWRkzH2KlQlzSvHplSGQKzFC1GP4HszaHgH8oFBeaaxmIUQjBgvWJNQwL7OkUnj007YrlnEpR');

      let reqBody = {
        bookId : bookData._id,
        bookName : bookData.title,
        bookDesc : bookData.abstract,
        bookImage : bookData.imageUrl,
        sellerMail : bookData.userMail,
        price: bookData.price,
        discountPrice:bookData.discountedPrice
      }

      let token = localStorage.getItem('token')
      let reqheader ={
        Authorization :   `Bearer ${token}`
      }
      let apiResponse = await buyBook(reqBody,reqheader)

      if(apiResponse.status == 200){
        let session = apiResponse.data.session
        window.location.href = session.url
      }else{
        toast.error(apiResponse.response.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error("Something went wrong while doing payment")
    }
  }

  // getData()
  return (
    <>
      <Header />

      <div className="bg-blue-300 m-10 border-2 border-black">
        <h1 className="text-center text-4xl">{bookData?.title}</h1>
        <div className="flex justify-around">
          <div>
            <img
              className="w-25"
              src={
                bookData?.imgUrl ||
                "https://plus.unsplash.com/premium_photo-1669652639337-c513cc42ead6?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym9va3N8ZW58MHx8MHx8fDA%3D"
              }
              alt=""
            />
          </div>
          <div>
            <h3>{bookData?.author}</h3>
            <h3>{bookData.publisher}</h3>
            <h3>{bookData?.isbn}</h3>
            <h3>{bookData?.noOfPages}</h3>
            <h3>{bookData?.language}</h3>
            <h3>{bookData?.price}</h3>
          </div>
        </div>
        <h3 className="text-center">{bookData?.abstract}</h3>
        <div className="flex justify-around text-center mt-3">
          <button className="bg-green-600 p-3 rounded-2xl mb-3">
            <Link to="/books">Go Back</Link>
          </button>
          <button
            onClick={()=>{setOpenModal(true)}}
            className="rounded-2xl bg-green-600 p-3 cursor-pointer hover:bg-amber-50 mb-3"
          >
            More Images
          </button>
          <button onClick={onBuyClick} className="rounded-2xl bg-green-600 p-3 cursor-pointer hover:bg-amber-50 mb-3">
            Buy Book
          </button>
        </div>
      </div>
      <Modal className="mx-60" dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader className="bg-gray-500 text-white">Terms of Service</ModalHeader>
        <ModalBody className="bg-gray-500">
          <div className="space-y-6 bg-gray-500 text-white">
          {
            bookData?.uploadedImages?.map((e)=>(
              <img className="w-50" src={`${baseUrl}/Uploads/${e}`} alt="" />
            ))
          }

          </div>
        </ModalBody>
        <ModalFooter className="bg-gray-500">
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default SingleBook;
