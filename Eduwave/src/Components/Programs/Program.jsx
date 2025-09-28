import React from 'react'
import program_1 from '../../assets/program-1.jpg'
import program_2 from '../../assets/program-2.jpg'
import program_3 from '../../assets/program-3.jpg'
import graduation from '../../assets/graduation.svg'
import master from '../../assets/master.svg'
import post from '../../assets/post.svg'

const Program = () => {
    return (
        <div className='programs w-[90%] my-[80px] mx-auto flex justify-between items-center max-md:flex-col'>
            <div className="program max-md:my-5 max-md:basis-full group/program relative cursor-pointer rounded-[10px] basis-[31%] ">
                <img className='block w-full rounded-[10px]' src={program_1} alt="" />
                <div className="caption opacity-0 pt-[70%]  group-hover/program:opacity-100 group-hover/program:pt-0">
                    <img className='w-16' src={graduation} alt="" />
                    <p>Graduation Degree</p>
                </div>
            </div>
            <div className="program max-md:my-5 max-md:basis-full group/program relative cursor-pointer rounded-[10px] basis-[31%] ">
                <img className='block w-full rounded-[10px] ' src={program_2} alt="" />
                <div className="caption opacity-0 pt-[70%]  group-hover/program:opacity-100 group-hover/program:pt-0">
                    <img className='w-16' src={master} alt="" />
                    <p>Master Degree</p>
                </div>
            </div>
            <div className="program max-md:my-5 max-md:basis-full group/program relative cursor-pointer rounded-[10px] basis-[31%] ">
                <img className='block w-full rounded-[10px] ' src={program_3} alt="" />
                <div className="caption opacity-0 pt-[70%]  group-hover/program:opacity-100 group-hover/program:pt-0">
                    <img className='w-16' src={post} alt="" />
                    <p>Post Graduation</p>
                </div>
            </div>
        </div>
    )
}

export default Program