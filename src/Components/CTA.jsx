// import React from 'react';
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';

const CTA = () => {
    return (
        <section className='mb-21'>
            <div className='w-full mx-auto max-w-[1480px] px-5'>
                <div className='flex justify-center'>
                    <h2 className='text-center sectionTittle mb-11'>Subscribe To Our Newsletter<br />Get The Best Offers</h2>
                </div>
                    <div className='flex justify-center items-center space-x-7'>
                        <span className='text-[#FF823B] text-lg'>With One Click</span>
                        <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[5%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
                            <span className='mr-3.5'>Subscribe</span>
                            <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
                            <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
                        </button>
                    </div>
            </div>
        </section>
    )
}

export default CTA