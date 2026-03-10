import React from 'react';
import { NavLink } from 'react-router-dom';
// img
import facebookIcon from '../assets/img/facebook.svg'
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';import logo from '../assets/img/logoRectangle.svg'


const footermain = () => {
    return (
        <div className='py-18 bg-[#E9FBF9] mt-35'>
            <section className='w-full max-w-[1480px] mx-auto px-5'>
                <div className='flex justify-center text-center mb-11'>
                    <h2 className='sectionTittle'>Subscribe To Our Newsletter<br />Get The Best Offers</h2>
                </div>
                <div className='flex space-x-7 justify-center items-center mb-21'>
                    <span className='text-lg text-[#FF823B]'>With One Click</span>
                    <button className='flex items-center rounded-4xl font-bold text-lg py-4.5 px-10 tracking-[5%] text-white bg-[#FF823B] '>
                        <span className='mr-3.5'>Learn More</span>
                        {/* <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" /> */}
                        <img className='' src={rightArrowWhiteIcon} alt="arrow icon" />
                    </button>
                    {/* <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 px-10 tracking-[5%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
                        <span className='mr-3.5'>Learn More</span>
                        <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
                        <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
                    </button> */}
                </div>
                {/* section */}
                <div className='flex justify-between items-center'>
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
                        <ul className='flex items-center text-[16px] text-[#124F48] space-x-16'> {/* gap-16 */}
                            <li><NavLink to='/aboutAmid'>About </NavLink></li>
                            <li className='text-[#FF823B] text-lg font-bold'><NavLink to='/Feautures'>Terms</NavLink></li>
                            <li><NavLink to='/Portfolio'>Blogs</NavLink></li>
                            <li><NavLink to='Reviews'>Contact</NavLink></li>
                        </ul>
                    </nav>
                    <p className='text-[#124F48] text-lg leading-9'>+998 1276 234<br />82/93 Boeind Street. NY<br />info@amid.mail.com</p>
                </div>

                {/* last */}
                <div className='bg-[#124F48] py-4 mt-18'>
                    <div className='flex justify-between'>
                        <span className='text-lg text-white'>All Rights Reserved @Debzui2020</span>
                        <ul className='flex space-x-7.5'>
                            <li>
                                <img src={facebookIcon} alt="" />
                            </li>
                            <li>
                                <img src={facebookIcon} alt="" />
                            </li>
                            <li>
                                <img src={facebookIcon} alt="" />
                            </li>
                            <li>
                                <img src={facebookIcon} alt="" />
                            </li>
                            <li>
                                <img src={facebookIcon} alt="" />
                            </li>
                        </ul>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default footermain