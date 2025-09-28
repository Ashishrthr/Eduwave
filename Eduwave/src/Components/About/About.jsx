import React from 'react'
import aboutImg from '../../assets/about-img.png'
import playIcon from '../../assets/play.png'

const About = ({setPlayState}) => {
  return (
    <div className='about w-[90%] flex justify-between items-center mt-[100px] mx-auto max-[800px]:flex-col-reverse'>
        <div className="about-left relative basis-[40%] ">
            <img className='w-full rounded-[10px]' src={aboutImg} alt="" />
            <img className='absolute inset-[50%] translate-[-50%] w-[60px] cursor-pointer opacity-50' src={playIcon} alt="" onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right basis-[56%]">
            <h3 className='text-[16px] text-[#212EA0] font-semibold'>ABOUT UNIVERSITY</h3>
            <h2 className='text-4xl max-sm:text-3xl text-[#000F38] font-bold my-[10px]'>Nurturing Tomorrow's Leaders Today</h2>
            <p className='about-p'>Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.</p>
            <p className='about-p'>With a focus on innovation, hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.</p>
            <p className='about-p'>Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway to achieve your goals and unlock your full potential in shaping the future of education.</p>
        </div>
    </div>
  )
}

export default About