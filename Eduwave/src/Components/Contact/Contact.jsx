import React from 'react'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import loc_icon from '../../assets/location-icon.png'
import { FaArrowRightLong  } from "react-icons/fa6"


const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "19e5af24-9a41-4ef7-b55e-2d969fa632c2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact my-[80px] mx-auto flex justify-between items-center max-slg:flex-col max-w-[90%]'>
        <div className="contact-left-col basis-[48%] max-slg:basis-full text-[#676767]">
            <h3 className='text-[25px] font-medium text-[#000F38] flex items-center'>Send us a message <img className='w-9 ml-2.5' src={msg_icon} alt="" /></h3>
            <p className='text-justify my-5'>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
            <ul>
                <li><img src={mail_icon} alt="" />Contact@Ashrathi.dev</li>
                <li><img src={phone_icon} alt="" />+91 7678785426</li>
                <li><img src={loc_icon} alt="" />56 Rajiv Nagar, City Mall, Pune 257865, India</li>
            </ul>
        </div>
        <div className="contact-right-col basis-[48%] max-slg:basis-full w-full max-slg:text-center text-[#676767]">
            <form onSubmit={onSubmit}>
                <label>Your name</label>
                <input type="text" name='name' placeholder='Enter Your Name' required/>
                <label>Phone number</label>
                <input type="tel" name='phone' placeholder='Enter Your Number' required/>
                <label>Write your message here</label>
                <textarea name="message" rows={6} placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn btn-dark flex items-center'>submit now <FaArrowRightLong  className='ml-2'/></button>
            </form>
            <span className='block my-5'>{result}</span>
        </div>
        
    </div>
  )
}

export default Contact