import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import React from 'react'
const Footer = () => {
  return (
<>
    <div className='bg-blue-950'>

    <div className='grid grid-cols-3 gap-5 text-white mt-5 p-5'>
    <div className='ms-5'>
      <h3>About Us</h3>
      <p className='mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio repudiandae eveniet, adipisci fugiat dolores consectetur iure fugit praesentium, mollitia tempora quae repellat corrupti vel ratione deserunt sapiente alias ab illo.</p>
    </div>
    <div>
      <h3>NewsLetter</h3>
      <h5 className='mt-5'>Stay Updated with Our Latest Trends</h5>
      <input className='bg-white text-black mt-3' type="text" placeholder='Email Id' />
    </div>
    <div>
      <h3>Follow Us</h3>
      <p className='mt-4'>Let Us Be Social</p>
        <span>
            <FontAwesomeIcon icon={faInstagram} />
          </span>
          <span className="ms-5">
            <FontAwesomeIcon icon={faXTwitter} />
          </span>
          <span className="ms-5">
            <FontAwesomeIcon icon={faFacebook} />
          </span>
    </div>
    </div>

    </div>
    <div className='bg-black'>
    <p className='text-center text-white'>Copyright © 2025 All rights reserved | This website is made by Abhishek Shaji</p>
    </div>
</>
  )
}

export default Footer