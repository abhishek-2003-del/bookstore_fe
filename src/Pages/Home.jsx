import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { toast } from 'react-toastify'
import { getLimitedBook } from '../Services/allapi'
const Home = () => {

  const [bookData,setBookData] = useState([])

  useEffect(()=>{
    getBookData()
  },[])

  const getBookData = async ()=>{

    try {

      let apiResponse = await getLimitedBook()
      console.log(apiResponse)
      if(apiResponse.status == 200){
        setBookData(apiResponse.data.limitData)
      }
      
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
    }

  }



  return (
    <>
    <Header/>
    <div
        className="w-full bg-cover bg-center flex justify-center items-center"
        style={{
          backgroundImage:
            'url("https://plus.unsplash.com/premium_photo-1682125773446-259ce64f9dd7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym9vayUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D")',
          height: "85vh",
        }}
      >
        <div>
          <h1 className="text-white text-4xl font-bold text-center">
            Wonderful Gifts
          </h1>
          <p className="text-white text-2xl">
            Give your friends and family a book
          </p>
          <input
            className="text-black w-100 mt-5 border rounded-2xl h-10 bg-white"
            type="search"
            placeholder="Search Books"
          />
        </div>
      </div>
      <div className="mt-7">
        <h1 className="text-center text-3xl">New Arrivals</h1>
        <h1 className="text-center text-4xl">
          Explore Our Latest Collections
        </h1>

        {
          bookData.length>0 && 
          <div className='grid grid-cols-4 gap-3'>
            {
              bookData.map((each=>(
                        <div className="max-w-sm rounded overflow-hidden shadow-lg mt-5 mx-auto">
          <img
            className="w-full"
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            alt="Book Cover"
          />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">{each.title}</div>
            <p className="text-gray-700 text-base">
                {each.abstract}
            </p>
          </div>
          <div className="px-6 pt-4 pb-2">
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
              #photography
            </span>
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
              #travel
            </span>
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
              #winter
            </span>
          </div>
        </div>
              )))
            }
          </div>

        }


       <div className='text-center'>
         <button className= ' border bg-blue-600 hover:bg-white m-5 p-3' type="button">Explore More</button>
       </div>
      </div>
      <div className='flex justify-around items-center gap-5 m-7'>
        <div>
          <h1 className='text-center text-3xl'>Featured Authors</h1>
          <h3 className='text-center text-4xl'>Captivates with every word</h3>
          <p className='m-3'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.</p>
          <p className='m-3'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.</p>
        </div>
        <div>
          <img src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg" alt="" />
        </div>
      </div>

      <div className='text-center'>
        <h1 className='text-3xl'>Testimonials</h1>
        <h3 className='text-4xl'>See What Others Are Saying</h3>
        <img className='mx-auto mt-5 rounded-full h-50 object-center' src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" />
        <p>Tressa Joseph</p>
        <p className='text-justify m-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore perspiciatis porro eveniet. Optio necessitatibus provident autem, quam qui, dicta molestiae quis quia deleniti aliquam magnam temporibus mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, deserunt optio eum dolorum iure consectetur quia facilis porro modi placeat ea quis explicabo maxime voluptatum unde animi nemo aperiam quos!</p>
      </div>
      <Footer/>
    </>
  )
}

export default Home