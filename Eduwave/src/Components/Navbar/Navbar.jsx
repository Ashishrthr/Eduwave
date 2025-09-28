import React, { useEffect, useState } from 'react'
import logo from "../../assets/logo.svg"
import { Link } from 'react-scroll';
import menu_icon from '../../assets/menu-icon.png'

function Navbar() {
    const[sticky, setsticky] = useState(false);
    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            window.scrollY > 500 ? setsticky(true) : setsticky(false);
        })
    },[]);
    const [toggle, settoggle] = useState(false);
    const togglemenu = () => {
        toggle ? settoggle(false) : settoggle(true);
    }


    return (
        <nav className= {`w-full text-white py-3.5 flex items-center justify-between fixed top-0 left-0 px-[10%] max-[1200px]:px-[5%]  ${sticky? 'bg-[#212EA0] transition-[.5s]' : ''} z-50`}>
            <img className='w-[180px] max-[1000px]:w-[140px]' src={logo} alt="" />

            <ul className={`space-x-10 max-[1000px]:space-x-5 max-slg:fixed max-slg:top-0 max-slg:-right-52 max-slg:bg-[#212EA0] max-slg:w-52 max-slg:pt-18 max-slg:duration-500 max-slg:bottom-0 ${toggle? 'max-slg:right-0' : ''} `}>
                <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
                <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
                <li><Link to='about' smooth={true} offset={-150} duration={500}>About Us</Link></li>
                <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
                <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
                <li><Link className='btn' to='contact' smooth={true} offset={-240} duration={500}>Contact Us</Link></li>
            </ul>
            <img className='slg:hidden block w-8 cursor-pointer z-50' src={menu_icon} alt="" onClick={togglemenu}/>
        </nav>
    )
}

export default Navbar