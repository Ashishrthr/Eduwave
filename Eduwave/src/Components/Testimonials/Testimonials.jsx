import React, { useRef } from 'react'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-4.png'
import user_2 from '../../assets/user-3.png'
import user_3 from '../../assets/user-2.png'
import user_4 from '../../assets/user-1.png'

const Testimonials = () => {

    const slider  = useRef();
    let tx = 0;

    const slideForward = () => {
        if (tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    const slideBackward = () => {
        if (tx < 0){
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;

    }

    return (
        <div className='testimonials px-[80px] max-slg:px-12 max-slg:m-[50px_auto_30px] my-[80px] mx-auto py-0 relative'>
            <img src={next_icon} alt="" className='absolute cursor-pointer top-[50%] w-[50px] bg-[#212EA0] rounded-[50%] p-[15px] transform-[translateY(-50%)] right-0 max-slg:w-9 max-slg:p-2.5' onClick={slideForward}/>
            <img src={back_icon} alt="" className='absolute cursor-pointer top-[50%] w-[50px] bg-[#212EA0] rounded-[50%] p-[15px] transform-[translateY(-50%)] left-0 max-slg:w-9 max-slg:p-2.5' onClick={slideBackward}/>
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>Oliver Codie</h3>
                                    <span>Eduwave, India</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>Madison Emerson</h3>
                                    <span>Eduwave, India</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>Willium Jackson</h3>
                                    <span>Eduwave, India</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>Riley Mackkenzie</h3>
                                    <span>Eduwave, India</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials