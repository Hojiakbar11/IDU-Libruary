import React from 'react';
import { NavLink } from 'react-router-dom';
// images
import logo from '../assets/img/logoRectangle.svg'
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';
import facebookIcon from '../assets/img/facebook.svg'

const FooterTest = () => {
    return (
        <div className='bg-[#E9FBF9] pt-18 mt-35'>
            {/* CTA */}
            <section className='pb-2 '>
                <div className='w-full max-w-[1480px] mx-auto px-5'>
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
            {/* terms */}
            <section className='pb-18 '>
                <div className='w-full max-w-[1480px] mx-auto px-5 flex justify-around items-center'>
                    <div className=''>
                    <NavLink to='/'>
                        <h1 className='flex items-center'>
                            <img className="w-8 h-8" src={logo} alt="LogoRestrangle" />
                            <span className='text-4xl text-[#124F48] ml-1 tracking-tight'>amid.</span>
                        </h1>
                    </NavLink>
                    <span className='text-[#FF823B] mt-2 text-xs'>business consultancy agency</span>
                </div>
                <nav>
                    <ul className='flex text-[16px] text-[#464646] space-x-16'> {/* gap-16 */}
                        <li className='text-[#0B041B] font-medium'><NavLink to='/aboutAmid'>About amid</NavLink></li>
                        <li><NavLink to='/Feautures'>Features</NavLink></li>
                        <li><NavLink to='/Portfolio'>Portfolio</NavLink></li>
                        <li><NavLink to='Reviews'>Reviews</NavLink></li>
                    </ul>
                </nav>
                <p className='text-[#124F48] text-lg leading-9'>+998 1276 234<br />82/93 Boeind Street. NY<br />info@amid.mail.com</p>
                </div>
            </section>
            {/* footer */}
            <section className='bg-[#124F48] py-4.5'>
                <div className=' flex justify-between w-full max-w-[1150px] mx-auto px-5'>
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
    )
}

export default FooterTest