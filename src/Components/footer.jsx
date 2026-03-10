// import React from 'react';
// import CTA from '../Components/CTA';
// import Terms from '../Components/terms';

// images
import facebookIcon from '../assets/img/facebook.svg'



const footer = () => {
  return (
    <section className='pt-35'>
      <div className=' '>
        <div>
          {/* <CTA /> */}
          {/* <Terms /> */}
        </div>
        <section className='bg-[#124F48] w-full mx-auto max-w-[1480px] px-5 py-4.5'>
          <div className='  flex justify-between'>
            <span className='text-lg text-white '>All Rights Reserved @Debzui2020</span>
            <ul className='flex space-x-7.5'>
              <li>
                <img src={facebookIcon} alt="facebook icon" />
              </li>
              <li>
                <img src={facebookIcon} alt="facebook icon" />
              </li>
              <li>
                <img src={facebookIcon} alt="facebook icon" />
              </li>
              <li>
                <img src={facebookIcon} alt="facebook icon" />
              </li>
              <li>
                <img src={facebookIcon} alt="facebook icon" />
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  )
}
export default footer