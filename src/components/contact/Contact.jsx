import React, { useRef, useState } from 'react'
import { ToastContainer,toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"
import emailjs from '@emailjs/browser'

function Contact() {
  const form=useRef();
  const [sent,setisSent]=useState(false);
  const sendEmail=(e)=>{
    e.preventDefault();
    emailjs
    .sendForm(
      "service_50kwwja",//Email js service id
      "template_996kgtd",//Emailjs template id
      form.current,
      "CiMVOEQFTY74P1J_f"//Email js public key
    )
    .then(
      ()=>{
        setisSent(true);
        form.current.reset();//reset from fill after sending
        toast.success("Message sent successfully!",{
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick:true,
          pauseOnHover: true,
          draggable: true,
          theme: 'dark',
        })
      },
      (error)=>{
        toast.error("Error sending message",error);
        toast.error("Failed to sent message,please try again later!",{
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick:true,
          pauseOnHover: true,
          draggable: true,
          theme: 'dark',
        })
      }
    )
  }




  return (
    <section id='contact' className='flex flex-col justify-center items-center py-2 px-[12vw] md:px-[7vw] lg:px-[20vw]'>

      <ToastContainer/>
      {/*section title*/}
      <div className='text-center mb-16'>
        <h2 className='text-4xl font-bold text-white'>Contact</h2>
        <div className='w-32 h-1 bg-sky-400 mx-auto mt-4'></div>
        <p className='text-gray-400 mt-4 text-lg font-semibold'>I'd love to connect, collabarate and work together.</p>
      </div>

      {/*contact form */}
      <div className='mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-white text-center'> Connect with me</h3>
        
        <form ref={form} onSubmit={sendEmail} className='mt-4 flex flex-col space-y-4'>
          <input type="email" name='user_email' placeholder='Your_email ' required
          className='w-full p-3 rounded-md bg-[#131025] text-white border-gray-600 focus:outline-none focus:border-purple-500'/>
          <input type="text" name='user_name' placeholder='Your Name' required
          className='w-full p-3 rounded-md bg-[#131025] text-white border-gray-600 focus:outline-none focus:border-purple-500'/>
          <input type="text" name='user_name' placeholder='Subject' required
          className='w-full p-3 rounded-md bg-[#131025] text-white border-gray-600 focus:outline-none focus:border-purple-500'/>
          <textarea name="message"  placeholder='Message'rows="4" 
          className='w-full p-3 rounded-md bg-[#131025] text-white border-gray-600 focus:outline-none focus:border-purple-500'></textarea>

          {/*submit*/}
          <button type='submit' className='w-full  bg-linear-to-r from-sky-500 to-cyan-400
  hover:from-sky-600 hover:to-cyan-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition'>
            Send</button>
        </form>

      </div>

    </section>
  )
}

export default Contact