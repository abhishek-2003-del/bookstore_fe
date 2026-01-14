import React from 'react'
import loadingImage from "../assets/bookloadgif.gif"
const Loader = () => {
  return (
    <img className='w-full h-155' src={loadingImage} alt="" />
  )
}

export default Loader