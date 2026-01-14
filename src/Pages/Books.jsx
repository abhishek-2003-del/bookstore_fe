import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { getAllBooks } from "../Services/allapi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";



const Books = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [bookData, setBookData] = useState([]);

  const [duplicateBookData, setDuplicateBookData] = useState([]);

  const [category, setAllCategory] = useState([]);

  const [searchKey, setSearchKey] = useState('')

    const [openModal, setOpenModal] = useState(true);
  const [email, setEmail] = useState("");


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
      getBookData();
    }
  }, [searchKey]);



  const getBookData = async () => {
    try {
      let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiResponse = await getAllBooks(header, searchKey);
      if (apiResponse.status == 200) {
        setBookData(apiResponse.data.bookData);
        setDuplicateBookData(apiResponse.data.bookData)

        let category = [];

        apiResponse.data.bookData.forEach((eachBook) => {
          
          if (!category.includes(eachBook.category)) {
            category.push(eachBook.category);
          }
        });
        setAllCategory(category);
      } else {
        toast.error(apiResponse.response.data.message);
        
      }
    } catch (error) {
      console.log(error);
    }
  };

const filterByCategory = (category)=>{
    let filteredBooks = duplicateBookData.filter((eachBook)=>eachBook.category==category)
    setBookData(filteredBooks)
}
  return (
    <>
      <Header />

      {isLoggedIn ? (
        <>
          <h1 className="text-center text-4xl">Collections</h1>

          <div className="flex justify-center p-6 gap-2">
            <input
            onChange={(e)=>setSearchKey(e.target.value)}
              type="text"
              placeholder="Search By Title"
              className="border p-2 w-96"
            />
            <button className="text-amber-50 bg-blue-900 p-2 border-gray-950 border-2">
              Search
            </button>
          </div>

          <div className="grid grid-cols-6 gap-4 mt-5">
            <div className="col-span-1 ms-10">
              <h1 className="text-3xl mb-5">Filters</h1>
              <div onClick={getBookData}>
                      <label htmlFor="inp" name="category" className="flex items-center">
                    <input id="inp" className="me-3" type="radio" name="category" />
                    All
                    </label>
                    </div>


                {
                  category.map((e, index)=>(
                    <div onClick={()=>filterByCategory(e)}>
                      <label htmlFor={index} id={index} name="category" className="flex items-center">
                    <input className="me-3" type="radio" name="category" />
                    {e}
                    </label>
                    </div>

                  ))
                }
            </div>

            {bookData.map((each) => (
              
              <div className="grid-cols-2">
                <div className="col-span-5">
                  <div className="max-w-sm rounded overflow-hidden shadow-lg mx-auto">
                    <img
                      className="w-full"
                      src={each.imgURL}
                      alt="Book Cover"
                    />

                    <div className="px-6 py-4">
                      <div className="font-bold text-xl mb-2">{each.title}</div>
                      <p className="text-gray-700 text-base">{each.author}</p>
                    </div>

                    <div className="px-6 pt-4 pb-2">
                      <span className="tag inline-block pe-4">
                        {each.price}
                      </span>
                      <span className="tag pe-4">{each.publisher}</span>
                      <span className="tag">{each.language}</span>
                    </div>
                    <Link to={`/view/${each._id}/book`} className="bg-blue-500 text-amber-50 rounded-2xl p-1">View More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center mt-10 text-xl">
          <img
            className="ms-115"
            src="https://imgs.search.brave.com/HEbAT5tY5Xr9uDnlEgZ74U1Y6Cn6CISWqOa-gsMkfPg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTg0/MzQwMTEwL3Bob3Rv/L2xvZ2luLWludGVy/bmV0LWJ1dHRvbi5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/aFFpbm83cXhpNnho/cjN3SFNZelA3d3Fk/TDBNSVN1Q21hQzgx/XzhvRTNpZz0"
            alt=""
          />
          Please Login
        </div>
      )}
    </>
  );
};
export default Books;