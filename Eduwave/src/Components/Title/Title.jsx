import React from 'react'

const Title = ({subTitle, title}) => {
  return (
    <div className='px-[10%] mt-[70px] mb-[30px]'>
        <p className='text-[15px] text-center uppercase text-[#212EA0] font-semibold'>{subTitle}</p>
        <h2 className='mt-[5px] mb-[30px] font-semibold text-[30px] text-[#000F38] text-center'>{title}</h2>
    </div>
  )
}

export default Title