import React from 'react'
import dark_arrow from "../../assets/rightArrow.svg"

function Hero() {
  return (
    <div className='w-[100%] h-[100vh] text-white hero flex justify-center items-center '>
        <div className="hero-text text-center max-w-[800px] max-sm:max-w-[400px]">
           <h1 className=' text-6xl max-sm:text-3xl font-semibold m-auto '>We Ensure better for a better world</h1> 
           <p className='max-w-[700px] max-sm:text-[14px] m-[10px_auto_20px] max-sm:m-[15px_auto_30px]'>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and ecperiences needed to excel in the dynamic field of education</p>
           <button className='btn inline-flex justify-center items-center'>Explore more <img className='w-5 ml-[10px]' src={dark_arrow} alt="" /></button>
        </div>        
    </div>
  )
}

export default Hero