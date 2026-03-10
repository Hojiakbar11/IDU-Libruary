// import React from 'react';
import blogPageList1 from '../assets/img/blogPageList1.jpg';
import blogPageList2 from '../assets/img/blogPageList2.jpg';
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';
const blog = () => {
  return (
    <section>
      <div className="w-full max-w-[1110px] mx-auto pt-35">
        <div className="flex justify-center mb-6">
          <span className="border py-2.5 px-7 rounded-sm border-[#F2FAF9] font-medium text-[#FF6107]">blog</span>
        </div>
        <h2 className="sectionTittle flex justify-center mb-6">We Publish Blogs Every Week</h2>
        <div className="flex justify-center">
          <p className="text-center text-[#464646] text-lg leading-7.5 mb-8.5 ">We understand how desperatly you want to grow in the business world & our motto<br />is to help you with practicale idea and plan </p>
        </div>
        <ul className='flex justify-between items-center pt-20.5 space-x-[79px]'>
          <li className='relative '>
            <span className='absolute -top-9 right-0 w-[75px] h-[75px] bg-[#124F48] text-white flex flex-col items-center justify-center rounded-[10px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] font-bold text-lg leading-tight text-center'>22<br />Dec</span>
            <img className='' src={blogPageList1} alt="" />
            <h3 className='font-bold text-2xl leading-7.5 mt-11 mb-9 '>Upgrowing Economy Needs More  Startups</h3>
            <p className='text-lg leading-7.5 mb-11 w-[496px]'>We understand how desperatly you want to grow in the business world & our motto is to help you with practicale idea and plan </p>
            <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[5%] hover:text-white hover:bg-[#FF823B] transition-all dura group'>
              <span className='mr-3.5'>Learn More</span>
              <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="" />
              <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="" />
            </button>
          </li>
          {/* 2 */}
          <li className='relative '>
            <span className='absolute -top-10 right-2 w-[75px] h-[75px] bg-[#124F48] text-white flex flex-col items-center justify-center rounded-[10px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] font-bold text-lg leading-tight text-center'>16<br />Dec</span>
            <img className='' src={blogPageList2} alt="" />
            <h3 className='font-bold text-2xl leading-7.5 mt-5 mb-9'>Team Has Some Unique Feature - What Yours?</h3>
            <p className='text-lg leading-7.5 mb-11 w-[496px]'>We understand how desperatly you want to grow in the business world & our motto is to help you with practicale idea and plan</p>
            <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[5%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
              <span className='mr-3.5'>Learn More</span>
              <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
              <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
            </button>
          </li>

        </ul>
      </div>
    </section>
  )
}

export default blog