import React from 'react'

const Footer = () => {
  return (
    <div className='border-t-1 border-[#797979] my-2.5 mx-auto py-4 flex justify-between items-center max-slg:block max-slg:text-center'>
        <p>
          © 2025 Eduwave. All rights reserved.  
        </p>
        <ul className='flex justify-between max-slg:justify-center space-x-5 '>
            <li>Terms of Services</li>
            <li>Privacy Policy</li>
        </ul>
    </div>
  )
}

export default Footer