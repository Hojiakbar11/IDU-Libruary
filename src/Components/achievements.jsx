import React from 'react';
// Rasmlar (Siz import qilgan tartibda)
import achievementSkrin1 from '../assets/img/achievementSkrin1.png';
import achievementSkrin2 from '../assets/img/achievementSkrin2.png';
import achievementBg1 from '../assets/img/achievementBg1.png';
import achievementBg2 from '../assets/img/achievementBg2.png';
import achievementRound from '../assets/img/achievementRound.png';
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';


const achievements = () => {
  return (
    <section className='pt-40'>
      <div className='w-full max-w-[1115px] mx-auto flex space-x-14'>
        {/* left */}
        <div>
          <span className='font-medium text-[#FF6107] tracking-[10%] px-[22px] py-2 border border-white'>achievements</span>
          <h2 className='mb-35 w-[540px] sectionTittle text-[#021D1A]'>We Worked With <span className='text-[#FF6107]'>100+</span> Company Over <span className='text-[#FF6107]'>10</span> Years</h2>
          {/* rasmlar */}
          <div className='relative w-[511px] h-[600px] '>
            {/* 1-img background */}
            <div className='absolute'>
              <img
                src={achievementBg1}
                className='w-full h-full object-cover rounded-[20px]'
                alt="Background"
              />
              {/* 2-img skrinshot */}
              <div className='absolute top-[76px] left-[67px] z-20 w-[377px] h-[524px] overflow-hidden rounded-t-3xl bg-white'>
                <img
                  src={achievementSkrin1}
                  className='w-full h-full block'
                  alt="Website Screenshot"
                />
              </div>
              {/* 3-img round */}
            </div>
            <div className='absolute top-[256px] left-[3px] z-10'>
              <img
                src={achievementRound}
                alt="Circle Shape"
              />
            </div>

          </div>
          <span className='font-bold text-2xl my-9 inline-block'>JobHub Job Finding Website</span>
          <p className='text-lg leading-9 -tracking-tight text-[#464646] mb-11'>This website has become one of the best ux interface  for users with an beautiful ui and also lucrative fot upcoming startups in the sectors</p>
          {/* <button className='flex space-x-3 py-4.5 px-9 bg-[#FF823B] rounded-4xl text-white font-bold text-lg '>
            <span className=''>View More Work</span>
            <img src={rightArrowWhiteIcon}
              alt="" />
          </button> */}
          <button className='flex items-center space-x-3 text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-9 hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
            <span>View More Work</span>
            <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
            <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
          </button>
        </div>

        {/* right */}
        <div>
          <ul className='space-y-7.5 pt-[53px]'>
            {/* 1 */}
            <li className='flex items-center'>
              <span className='font-bold text-4xl leading-20 text-[#124F485E]/37 mr-15'>9k+</span>
              <span className='font-medium text-lg leading-6.5 text-[#124F48] mr-20'>Completed Full Projects</span>
              <span className='font-bold text-[14px] text-[#FF823B]'>From 789+ Companies</span>
            </li>
            {/* 2 */}
            <li className='flex items-center'>
              <span className='font-bold text-4xl leading-20 text-[#124F485E]/37 mr-15'>924+</span>
              <span className='font-medium text-lg leading-6.5 text-[#124F48] mr-20'>Satisfiingly Happy
                Clients</span>
              <span className='font-bold text-[14px] text-[#FF823B]'>From 100+ Countries</span>
            </li>
            {/* 3 */}
            <li className='flex items-center'>
              <span className='font-bold text-4xl leading-20 text-[#124F485E]/37 mr-15'>416</span>
              <span className='font-medium text-lg leading-6.5 text-[#124F48] mr-20'>Expertised  Unit
                Employees</span>
              <span className='font-bold text-[14px] text-[#FF823B]'>From 20+ Countries</span>
            </li>
            {/* 4 */}
            <li className='flex items-center'>
              <span className='font-bold text-4xl leading-20 text-[#124F485E]/37 mr-15'>3024</span>
              <span className='font-medium text-lg leading-6.5 text-[#124F48] mr-20'>Startups Case
                Studies</span>
              <span className='font-bold text-[14px] text-[#FF823B]'>From 100+ Companies</span>
            </li>
          </ul>
          {/* rasmlar */}
          <div className='relative w-[511px] h-[600px] mt-17.5'>
            {/* 1-img background */}
            <div className='absolute'>
              <img
                src={achievementBg2}
                className='w-full h-full object-cover rounded-[20px]'
                alt="Background"
              />
              {/* 2-img skrinshot */}
              <div className='absolute top-[76px] left-[67px] z-20 w-[377px] h-[524px] overflow-hidden rounded-[20px] shadow-[0_21px_94px_rgba(0,0,0,0.06)] bg-white'>
                <img
                  src={achievementSkrin2}
                  className='w-full h-full block'
                  alt="Website Screenshot"
                />
              </div>
              {/* 3-img round */}
            </div>
            <div className='absolute top-[256px] left-[3px] z-10'>
              <img
                src={achievementRound}
                alt="Circle Shape"
              />
            </div>
          </div>
          {/* rasmlar */}
          <span className='font-bold text-2xl my-9 inline-block'>CENT - Payment App Landing Website</span>
          <p className='text-lg leading-9  text-[#464646] '>This website has become one of the best ux interface<br />for users with an beautiful ui and also lucrative fot<br />upcoming startups in the sectors</p>
        </div>
      </div>
    </section>
  )
}

export default achievements