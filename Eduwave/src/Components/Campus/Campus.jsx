import React from 'react'
import gallery_1 from '../../assets/gallery-1.jpeg'
import gallery_2 from '../../assets/gallery-2.png'
import gallery_3 from '../../assets/gallery-3.png'
import gallery_4 from '../../assets/gallery-4.png'
import { FaLongArrowAltRight } from "react-icons/fa"

const Campus = () => {
  return (
    <div className='campus w-[90%] my-[80px] mx-auto text-center'>
        <div className="gallery mb-[40px] flex justify-between items-center max-[800px]:flex-wrap max-[450px]:flex-col">
            <img src={gallery_1} alt="" />
            <img src={gallery_2} alt="" />
            <img src={gallery_3} alt="" />
            <img src={gallery_4} alt="" />
        </div>
        <button className='btn btn-dark flex items-center mx-auto cursor-pointer'>See More Here <div><FaLongArrowAltRight className='ml-2'/></div></button>
    </div>
  )
}

export default Campus