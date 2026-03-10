// import React from 'react'  

// images
import BtnLogo from '../assets/img/DemoVideoBtn.svg';
const hero = () => {
  return (
    <section className=''>
      <div className='w-full max-w-[1319px] mx-auto pl-30  bg-[#E9FBF9] pt-18 pb-26'>
        <div className='mb-7.5'>
          <span className='tracking-[10%] px-5.5 py-2 bg-white border-[#F2FAF9] text-[#FF6107]'>it works!</span>
        </div>
        <h2 className='w-[570px] font-extrabold text-[64px] leading-20 text-[#021D1A] mb-7.5'>Try Our Business Ideas to grow Rapidly</h2>
        <p className='w-[428px] text-lg leading-7.5 mb-13'>We understand how desperatly you want to grow in the business world & our motto is to help you with practicale idea and plan </p>
        <div className='flex items-center'>
          <div className='mr-[55px]'>
            <button className='px-10 py-4.5 bg-[#FF823B] rounded-4xl text-white font-bold text-lg tracking-[0.05em] hover:scale-105 transition-transform'>Get Started</button>
          </div>
          <button className='flex items-center hover:scale-105 transition-transform'>
            <div className='mr-4'>
              <img className='px-3 py-3 bg-white rounded-[50%]' src={BtnLogo} alt="play icon" />
            </div>
            <span className='font-bold text-lg tracking-[0.05em] text-[#FF823B]'>DEMO VIDEO</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default hero